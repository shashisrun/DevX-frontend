import { useEffect, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { useStore } from '../store';

const WS_URL = `${import.meta.env.VITE_REACT_APP_API_BASE_URL}/ws`;

export function useWebSocket() {
  const socketRef = useRef<Socket | null>(null);
  const setIndexingTasks = useStore((s) => s.setIndexingTasks);
  const setSearchResults = useStore((s) => s.setSearchResults);
  const setDiffResults = useStore((s) => s.setDiffResults);
  const addLog = useStore((s) => s.addLog);

  useEffect(() => {
    socketRef.current = io(WS_URL, { transports: ['websocket'] });

    socketRef.current.on('indexing_progress', (data) => {
      setIndexingTasks(data.tasks);
      addLog(`Indexing: ${JSON.stringify(data)}`);
    });
    socketRef.current.on('search_results', (data) => {
      setSearchResults(data.results);
      addLog(`Search: ${JSON.stringify(data)}`);
    });
    socketRef.current.on('diff_result', (data) => {
      setDiffResults(data.diffs);
      addLog(`Diff: ${JSON.stringify(data)}`);
    });
    socketRef.current.on('logs', (log) => {
      addLog(log);
    });
    socketRef.current.on('connect_error', () => {
      addLog('WebSocket connection error. Retrying...');
    });

    return () => {
      socketRef.current?.disconnect();
    };
  }, [setIndexingTasks, setSearchResults, setDiffResults, addLog]);

  return socketRef;
}
