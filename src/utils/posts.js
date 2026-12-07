import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase";

export async function deletePost(postId) {
  await deleteDoc(doc(db, "posts", postId));
}