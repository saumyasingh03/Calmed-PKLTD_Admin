import io from "socket.io-client";

const socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:3005");

export const useChatSocket = () => {
  const joinRoom = (chatId: string, onMessages: (msgs: any[]) => void) => {
    socket.emit("joinRoom", chatId);
    socket.on("chatHistory", onMessages);
  };

  const sendMessage = (message: any) => {
    socket.emit("sendMessage", message);
  };

  const receiveMessage = (callback: (msg: any) => void) => {
    socket.on("receiveMessage", callback);
  };

  const cleanup = () => {
    socket.off("chatHistory");
    socket.off("receiveMessage");
  };

  return { joinRoom, sendMessage, receiveMessage, cleanup };
};
