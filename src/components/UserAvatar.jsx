function UserAvatar({ user }) {
  if (user?.photo) {
    return <img src={user.photo} alt="" />;
  }

  const initials = user?.name
    ?.trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return <span>{initials || "👤"}</span>;
}

export default UserAvatar;