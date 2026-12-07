import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { doc, getDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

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

function Avatar({ person }) {
  return person?.photoURL ? (
    <img
      src={person.photoURL}
      alt={person.name || ""}
      className="h-full w-full rounded-full object-cover"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0b1325] font-bold text-white dark:bg-[#a9cdbe] dark:text-[#0b1325]">
      {getInitials(person?.name)}
    </div>
  );
}

function StoriesRow() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [followingIds, setFollowingIds] = useState([]);
  const [profiles, setProfiles] = useState({});

  useEffect(() => {
    if (!user) return;
    return onSnapshot(doc(db, "users", user.uid), (snap) => {
      setFollowingIds(snap.data()?.following || []);
    });
  }, [user]);

  const idsKey = user ? [user.uid, ...followingIds].slice(0, 30).join(",") : "";

  useEffect(() => {
    if (!idsKey) return;
    let cancelled = false;

    Promise.all(
      idsKey.split(",").map(async (id) => {
        const snap = await getDoc(doc(db, "users", id));
        return [id, { id, ...(snap.data() || {}) }];
      })
    )
      .then((entries) => {
        if (!cancelled) setProfiles(Object.fromEntries(entries));
      })
      .catch((err) => console.error("Stories profiles error:", err));

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  if (!user) return null;

  const me = profiles[user.uid] || {
    name: user.displayName,
    photoURL: user.photoURL,
  };

  const people = followingIds.map((id) => profiles[id]).filter(Boolean);

  return (
    <section
      aria-label="Stories"
      className="flex gap-6 overflow-x-auto rounded-3xl border border-[#C4DACE] bg-white px-6 py-5 dark:border-[#1B2840] dark:bg-[#0b1325]"
    >
      <div className="w-[84px] shrink-0 text-center">
        <div className="mx-auto mb-1.5 h-[72px] w-[72px] rounded-full border-[3px] border-[#C4DACE] p-[3px] dark:border-[#2A3A55]">
          <Avatar person={me} />
        </div>
        <span className="block truncate text-[13px] text-[#3E4B5C] dark:text-[#9FB5AB]">
          Your story
        </span>
      </div>

      {people.map((person) => (
        <button
          key={person.id}
          type="button"
          onClick={() => navigate(`/profile/${person.id}`)}
          className="w-[84px] shrink-0 text-center"
        >
          <div className="mx-auto mb-1.5 h-[72px] w-[72px] rounded-full border-[3px] border-[#C4DACE] p-[3px] dark:border-[#2A3A55]">
            <Avatar person={person} />
          </div>
          <span className="block truncate text-[13px] text-[#3E4B5C] dark:text-[#9FB5AB]">
            {person.name || "Member"}
          </span>
        </button>
      ))}
    </section>
  );
}

export default StoriesRow;