import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { sendProfileShare } from "../utils/messages";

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

function ShareProfileModal({ profile, onClose }) {
  const { user } = useAuth();
  const [people, setPeople] = useState([]);
  const [search, setSearch] = useState("");
  const [sentTo, setSentTo] = useState([]);
  const [sending, setSending] = useState("");

  useEffect(() => {
    async function loadPeople() {
      try {
        const snap = await getDocs(collection(db, "users"));
        setPeople(
          snap.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .filter((p) => p.id !== user?.uid)
        );
      } catch (err) {
        console.error(err);
      }
    }
    loadPeople();
  }, [user]);

  const results = people.filter((p) =>
    (p.name || "").toLowerCase().includes(search.trim().toLowerCase())
  );

  async function handleSend(person) {
    setSending(person.id);
    try {
      await sendProfileShare(person, { uid: user.uid, name: profile.name });
      setSentTo((prev) => [...prev, person.id]);
    } catch (err) {
      console.error(err);
      alert("Couldn't share the profile. Try again.");
    }
    setSending("");
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-md rounded-3xl border border-[#C4DACE] bg-white p-6 text-[#0b1325] dark:border-[#1B2840] dark:bg-[#0b1325] dark:text-[#E9F1EC]">
        <h2 className="font-serif text-2xl font-bold">Share profile</h2>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for an account"
          aria-label="Search accounts"
          className="mt-4 w-full rounded-full border border-[#8FB0A0] bg-white px-5 py-3 text-[#0b1325] placeholder-gray-500 focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black dark:text-[#E9F1EC]"
        />

        <div className="mt-4 max-h-72 overflow-y-auto">
          {results.length === 0 && (
            <p className="py-6 text-center text-[#3E4B5C] dark:text-[#9FB5AB]">
              No accounts found.
            </p>
          )}

          {results.map((person) => (
            <div
              key={person.id}
              className="flex items-center gap-3 border-t border-[#E3EEE8] py-3 dark:border-[#1B2840]"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] text-sm font-bold text-[#0b1325]">
                {getInitials(person.name)}
              </div>
              <span className="min-w-0 flex-1 truncate font-semibold">{person.name}</span>
              <button
                type="button"
                onClick={() => handleSend(person)}
                disabled={sentTo.includes(person.id) || sending === person.id}
                className="rounded-full bg-[#f2b53a] px-4 py-2 text-sm font-bold text-[#0b1325] hover:brightness-95 disabled:opacity-60"
              >
                {sentTo.includes(person.id)
                  ? "Sent ✓"
                  : sending === person.id
                  ? "Sending..."
                  : "Send"}
              </button>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#8FB0A0] px-5 py-2.5 text-sm font-bold hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:hover:bg-[#16233B]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShareProfileModal;