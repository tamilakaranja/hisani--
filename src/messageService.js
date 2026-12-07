import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "./firebase";

export async function sendMessage(conversationId, senderId, text) {
  await addDoc(collection(db, "conversations", conversationId, "messages"), {
    text,
    senderId,
    createdAt: serverTimestamp(),
  });
}