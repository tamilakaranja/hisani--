import { useEffect, useState } from "react";
import { collection, getDocs, limit, query } from "firebase/firestore";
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

function StoriesRow() {
  const { user } = useAuth();
  const [people, setPeople] = useState([]);

  useEffect(() => {
    async function loadPeople() {
      try {
        const snapshot = await getDocs(query(collection(db, "users"), limit(15)));
        const list = snapshot.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }))
          .filter((person) => person.id !== user?.uid);
        setPeople(list);
      } catch (error) {
        console.log(error);
      }
    }
    loadPeople();
  }, [user]);

  return (
    <section aria-label="Stories">
      <button type="button">
        <div>
          <div>+</div>
        </div>
        <span>Your story</span>
      </button>

      {people.map((person) => (
        <button key={person.id} type="button">
          <div>
            <div>{getInitials(person.name)}</div>
          </div>
          <span>{person.name}</span>
        </button>
      ))}
    </section>
  );
}

export default StoriesRow;