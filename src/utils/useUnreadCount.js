import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { subscribeToChats } from "./messages";

export function useUnreadCount() {
  const { user } = useAuth();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!user) {
      setCount(0);
      return;
    }

    return subscribeToChats(user.uid, (chats) => {
      const total = chats.reduce(
        (sum, chat) => sum + (chat.unread?.[user.uid] || 0),
        0
      );
      setCount(total);
    });
  }, [user]);

  return count;
}