import { Link } from "react-router-dom";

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

function PersonCard({ person }) {
 return (
  <Link
    to={`/profile/${person.id}`}
    className="flex items-center gap-3.5 rounded-2xl border border-[#C4DACE] bg-white p-3 transition hover:-translate-y-0.5 hover:shadow-md dark:border-[#1B2840] dark:bg-[#0b1325]"
  >
    {person.photoURL ? (
      <img src={person.photoURL} alt="" className="h-12 w-12 shrink-0 rounded-full object-cover" />
    ) : (
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] font-bold text-[#0b1325]">
        {getInitials(person.name)}
      </span>
    )}
    <div className="min-w-0">
      <b className="block truncate">{person.name || "Hisani member"}</b>
      {person.location && (
        <p className="truncate text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">{person.location}</p>
      )}
    </div>
  </Link>
);
  
}

export default PersonCard;