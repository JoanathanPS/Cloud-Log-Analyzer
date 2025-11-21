import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

let logSocket;
let alertSocket;

export const initSockets = () => {
  if (!logSocket) {
    logSocket = io(`${SOCKET_URL}/stream/logs`, {
      transports: ['websocket'],
      autoConnect: true,
    });
  }
  if (!alertSocket) {
    alertSocket = io(`${SOCKET_URL}/stream/alerts`, {
      transports: ['websocket'],
      autoConnect: true,
    });
  }
  return { logSocket, alertSocket };
};

export const getLogSocket = () => logSocket;
export const getAlertSocket = () => alertSocket;

