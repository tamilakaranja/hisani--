import { doc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { db } from "../firebase";

export async function followUser(myUid, theirUid) {
  await updateDoc(doc(db, "users", myUid), {
    following: arrayUnion(theirUid),
  });
}

export async function unfollowUser(myUid, theirUid) {
  await updateDoc(doc(db, "users", myUid), {
    following: arrayRemove(theirUid),
  });
}