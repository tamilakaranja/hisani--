import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { auth, db } from "../firebase";

export async function notify({ toUserId, type, postId = null, text = "", id = null }) {
  const me = auth.currentUser;
  if (!me || !toUserId || toUserId === me.uid) return;

  const data = {
    toUserId,
    fromUserId: me.uid,
    fromName: me.displayName || me.email.split("@")[0],
    type,
    postId,
    text,
    read: false,
    createdAt: serverTimestamp(),
  };

  try {
    if (id) await setDoc(doc(db, "notifications", id), data);
    else await addDoc(collection(db, "notifications"), data);
  } catch (err) {
    console.error("Notification failed:", err);
  }
}

export async function removeNotification(id) {
  try {
    await deleteDoc(doc(db, "notifications", id));
  } catch (err) {
    console.error("Remove notification failed:", err);
  }
}