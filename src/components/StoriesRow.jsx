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
    <section
      aria-label="Stories"
      className="flex gap-6 overflow-x-auto rounded-3xl border border-[#C4DACE] bg-white px-6 py-5 dark:border-[#1B2840] dark:bg-[#0b1325]"
    >
      <button type="button" className="w-[84px] shrink-0 text-center">
        <div className="mx-auto mb-1.5 h-[72px] w-[72px] rounded-full border-[3px] border-[#f2b53a] p-[3px]">
          <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0b1325] text-2xl font-bold text-white dark:bg-[#a9cdbe] dark:text-[#0b1325]">
            +
          </div>
        </div>
        <span className="block truncate text-[13px] text-[#3E4B5C] dark:text-[#9FB5AB]">
          Your story
        </span>
      </button>

      {people.map((person) => (
        <button key={person.id} type="button" className="w-[84px] shrink-0 text-center">
          <div className="mx-auto mb-1.5 h-[72px] w-[72px] rounded-full border-[3px] border-[#f2b53a] p-[3px]">
            <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0b1325] font-bold text-white dark:bg-[#a9cdbe] dark:text-[#0b1325]">
              {getInitials(person.name)}
            </div>
          </div>
          <span className="block truncate text-[13px] text-[#3E4B5C] dark:text-[#9FB5AB]">
            {person.name}
          </span>
        </button>
      ))}
    </section>
  );
}

export default StoriesRow;