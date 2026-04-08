const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:5000';

class WebSocketService {
  constructor() {
    this.ws = null;
    this.listeners = new Map();
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 5;
    this.reconnectDelay = 2000;
    this.isConnecting = false;
  }

  connect() {
    if (this.ws?.readyState === WebSocket.OPEN || this.isConnecting) return;
    this.isConnecting = true;

    try {
      this.ws = new WebSocket(WS_URL);

      this.ws.onopen = () => {
        this.isConnecting = false;
        this.reconnectAttempts = 0;
        this._emit('open');
      };

      this.ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          this._emit('message', data);
        } catch {
          console.error('WS: Failed to parse message');
        }
      };

      this.ws.onclose = () => {
        this.isConnecting = false;
        this._emit('close');
        this._scheduleReconnect();
      };

      this.ws.onerror = (err) => {
        this.isConnecting = false;
        this._emit('error', err);
      };
    } catch (err) {
      this.isConnecting = false;
      console.error('WS: Connection failed', err);
    }
  }

  send(data) {
    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify(data));
    }
  }

  search(query) {
    this.send({ type: 'search', query });
  }

  on(event, callback) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(callback);
    return () => this.listeners.get(event)?.delete(callback); // returns unsubscribe fn
  }

  disconnect() {
    this.maxReconnectAttempts = 0; // stop reconnect loop
    this.ws?.close();
    this.ws = null;
  }

  _emit(event, data) {
    this.listeners.get(event)?.forEach((cb) => cb(data));
  }

  _scheduleReconnect() {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) return;
    this.reconnectAttempts++;
    const delay = this.reconnectDelay * this.reconnectAttempts;
    setTimeout(() => this.connect(), delay);
  }
}

// Singleton instance shared across the app
export const wsService = new WebSocketService();
