import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { uploadToCloudinary } from "./cloudinary";

export async function updateProfileImage(file, field) {
  const u = auth.currentUser;
  if (!u) throw new Error("Not logged in");

  const url = await uploadToCloudinary(file);
  await setDoc(doc(db, "users", u.uid), { [field]: url }, { merge: true });
}