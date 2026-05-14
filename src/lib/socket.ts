import { io } from "socket.io-client";

// The socket connects to the same host that serves the page
export const socket = io();

export const useSocket = () => {
  return socket;
};
