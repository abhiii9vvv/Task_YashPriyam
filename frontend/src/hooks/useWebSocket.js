import { useState, useEffect, useCallback, useRef } from 'react';
import { wsService } from '../services/websocket';

/**
 * Custom hook that manages WebSocket connection state and real-time search results.
 */
export const useWebSocket = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [searchResults, setSearchResults] = useState(null); // null = not searching
  const [wsError, setWsError] = useState(null);
  const debounceTimer = useRef(null);

  useEffect(() => {
    wsService.connect();

    const offOpen = wsService.on('open', () => {
      setIsConnected(true);
      setWsError(null);
    });
    const offClose = wsService.on('close', () => setIsConnected(false));
    const offError = wsService.on('error', () => {
      setWsError('WebSocket connection error');
      setIsConnected(false);
    });
    const offMessage = wsService.on('message', (data) => {
      if (data.type === 'searchResults') {
        setSearchResults(data.data);
      }
    });

    return () => {
      offOpen();
      offClose();
      offError();
      offMessage();
    };
  }, []);

  /**
   * Debounced search — fires 300ms after the user stops typing.
   */
  const search = useCallback((query) => {
    clearTimeout(debounceTimer.current);
    if (query.trim() === '') {
      setSearchResults(null); // clear search → show all posts
      return;
    }
    debounceTimer.current = setTimeout(() => {
      wsService.search(query);
    }, 300);
  }, []);

  return { isConnected, searchResults, wsError, search };
};
