import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

function getInitials(name = "") {
  return (
    name
      .trim()
      .split(" ")
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?"
  );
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
    <Link to={`/profile/${userId}`} aria-label={`View ${name || "user"}'s profile`}>
      {profile?.photoURL ? (
        <img src={profile.photoURL} alt="" />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </Link>
  );
}

export default ProfileAvatar;