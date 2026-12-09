import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

function getInitials(name = "") {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

function ProfileAvatar({ userId, fallbackName = "" }) {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    if (!userId) return;
    return onSnapshot(doc(db, "users", userId), (snap) => {
      setProfile(snap.data() || null);
    });
  }, [userId]);

  const name = profile?.name || fallbackName;

  return (
    <Link
      to={`/profile/${userId}`}
      aria-label={`View ${name || "user"}'s profile`}
      className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#f2b53a] font-bold text-[#0b1325] transition hover:opacity-85"
    >
      {profile?.photoURL ? (
        <img src={profile.photoURL} alt="" className="h-full w-full object-cover" />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </Link>
  );
}

export default ProfileAvatar;