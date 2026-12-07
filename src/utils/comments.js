import {
  collection,
  addDoc,
  doc,
  updateDoc,
  increment,
  serverTimestamp,
  query,
  orderBy,
  onSnapshot,
} from "firebase/firestore";
import { auth, db } from "../firebase";

export async function addComment(postId, text) {
  const me = auth.currentUser;
  if (!me) return;

  await addDoc(collection(db, "posts", postId, "comments"), {
    text,
    authorId: me.uid,
    authorName: me.displayName || me.email.split("@")[0],
    createdAt: serverTimestamp(),
  });

  await updateDoc(doc(db, "posts", postId), {
    comments: increment(1),
  });
}

export function subscribeToComments(postId, callback) {
  const q = query(
    collection(db, "posts", postId, "comments"),
    orderBy("createdAt", "asc")
  );

  return onSnapshot(q, (snapshot) => {
    callback(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
}