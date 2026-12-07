import {
  doc,
  setDoc,
  addDoc,
  collection,
  serverTimestamp,
   increment,
  query,
  where,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { auth, db } from "../firebase";

export function getChatId(a, b) {
  return [a, b].sort().join("_");
}

export async function sendProfileShare(toPerson, sharedProfile) {
  const me = auth.currentUser;
  if (!me) throw new Error("Not logged in");

  const chatId = getChatId(me.uid, toPerson.id);
  const senderName = me.displayName || me.email.split("@")[0];

  await setDoc(
    doc(db, "chats", chatId),
    {
      members: [me.uid, toPerson.id],
      memberNames: { [me.uid]: senderName, [toPerson.id]: toPerson.name || "" },
      lastMessage: "Profile shared",
      updatedAt: serverTimestamp(),
      unread: { [toPerson.id]: increment(1) },
    },
    { merge: true }
  );

  await addDoc(collection(db, "chats", chatId, "messages"), {
    senderId: me.uid,
    senderName,
    type: "profile",
    text: "Profile shared",
    sharedProfileId: sharedProfile.uid,
    sharedProfileName: sharedProfile.name,
    createdAt: serverTimestamp(),
  });
}



export function subscribeToChats(userId, callback) {
  const q = query(
    collection(db, "chats"),
    where("members", "array-contains", userId),
    orderBy("updatedAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    callback(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  });
}

export function subscribeToMessages(chatId, callback) {
  const q = query(
    collection(db, "chats", chatId, "messages"),
    orderBy("createdAt", "asc")
  );

  return onSnapshot(q, (snapshot) => {
    callback(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    );
  });
}

export async function sendMessage(chatId, text, otherId) {
  const me = auth.currentUser;
  if (!me) throw new Error("Not logged in");

  const senderName = me.displayName || me.email.split("@")[0];

  await addDoc(collection(db, "chats", chatId, "messages"), {
    senderId: me.uid,
    senderName,
    type: "text",
    text,
    createdAt: serverTimestamp(),
  });

  await setDoc(
    doc(db, "chats", chatId),
    {
      lastMessage: text,
      updatedAt: serverTimestamp(),
       unread: { [otherId]: increment(1) },
    },
    { merge: true }
  );
}
export async function markChatRead(chatId) {
  const me = auth.currentUser;
  if (!me) return;

  await setDoc(
    doc(db, "chats", chatId),
    { unread: { [me.uid]: 0 } },
    { merge: true }
  );
}