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
    <div>
      <div>
        <h2>Share profile</h2>

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search for an account"
          aria-label="Search accounts"
        />

        <div>
          {results.length === 0 && <p>No accounts found.</p>}

          {results.map((person) => (
            <div key={person.id}>
              <div>{getInitials(person.name)}</div>
              <span>{person.name}</span>
              <button
                type="button"
                onClick={() => handleSend(person)}
                disabled={sentTo.includes(person.id) || sending === person.id}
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

        <button type="button" onClick={onClose}>Done</button>
      </div>
    </div>
  );
}

export default ShareProfileModal;