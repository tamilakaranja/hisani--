import { doc, setDoc, addDoc, collection, serverTimestamp } from "firebase/firestore";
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