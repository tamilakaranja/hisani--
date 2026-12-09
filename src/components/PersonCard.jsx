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
    <Link to={`/profile/${person.id}`}>
      {person.photoURL ? (
        <img src={person.photoURL} alt="" />
      ) : (
        <span>{getInitials(person.name)}</span>
      )}
      <div>
        <b>{person.name || "Hisani member"}</b>
        {person.location && <p>{person.location}</p>}
      </div>
    </Link>
  );
}

export default PersonCard;