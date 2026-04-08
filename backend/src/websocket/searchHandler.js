const { WebSocketServer } = require('ws');
const { searchPosts } = require('../services/postService');

let clients = new Set();

/**
 * Initialise the WebSocket server attached to the existing HTTP server.
 */
const initWebSocket = (server) => {
  const wss = new WebSocketServer({ server });

  wss.on('connection', (ws, req) => {
    clients.add(ws);
    const ip = req.socket.remoteAddress;
    console.log(`🔌 WS client connected [${ip}] — total: ${clients.size}`);

    // Send a welcome / ready message
    ws.send(JSON.stringify({ type: 'connected', message: 'WebSocket ready' }));

    ws.on('message', async (raw) => {
      let parsed;
      try {
        parsed = JSON.parse(raw);
      } catch {
        ws.send(JSON.stringify({ type: 'error', message: 'Invalid JSON' }));
        return;
      }

      if (parsed.type === 'search') {
        const query = parsed.query ?? '';
        try {
          const results = await searchPosts(query);
          if (ws.readyState === ws.OPEN) {
            ws.send(
              JSON.stringify({
                type: 'searchResults',
                query,
                data: results,
                count: results.length,
              })
            );
          }
        } catch (err) {
          console.error('WS search error:', err.message);
          if (ws.readyState === ws.OPEN) {
            ws.send(
              JSON.stringify({ type: 'error', message: 'Search failed' })
            );
          }
        }
      }
    });

    ws.on('close', () => {
      clients.delete(ws);
      console.log(`🔌 WS client disconnected — total: ${clients.size}`);
    });

    ws.on('error', (err) => {
      console.error('WS error:', err.message);
      clients.delete(ws);
    });
  });

  console.log('✅ WebSocket server initialised');
  return wss;
};

module.exports = { initWebSocket };
