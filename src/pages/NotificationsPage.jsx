import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { collection, onSnapshot, query, where } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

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

function timeAgo(timestamp) {
  if (!timestamp) return "Just now";
  const seconds = Math.floor((Date.now() - timestamp.toMillis()) / 1000);
  if (seconds < 60) return "Just now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d`;
  return timestamp.toDate().toLocaleDateString();
}

function describe(n) {
  if (n.type === "like") return "liked your post";

  if (n.type === "comment") {
    return n.text
      ? `commented on your post: "${n.text}"`
      : "commented on your post";
  }

  if (n.type === "repost") return "reposted your post";

  if (n.type === "follow") return "started following you";

  return "sent you a notification";
}

function NotificationsPage() {
  const { user } = useAuth();
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, "notifications"),
      where("toUserId", "==", user.uid)
    );

    return onSnapshot(
      q,
      (snapshot) => {
        const time = (n) => n.createdAt?.toMillis() ?? Date.now();
        setNotifications(
          snapshot.docs
            .map((d) => ({ id: d.id, ...d.data() }))
            .sort((a, b) => time(b) - time(a))
        );
      },
      (error) => console.error("Notifications error:", error)
    );
  }, [user]);

  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1180px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="text-[#0b1325] dark:text-[#E9F1EC]">
          <h1 className="mb-4 text-4xl font-bold">Notifications</h1>

          {notifications.length === 0 ? (
            <p className="rounded-[28px] border border-[#C4DACE] bg-white p-10 text-center text-[#3E4B5C] dark:border-[#1B2840] dark:bg-[#0b1325] dark:text-[#9FB5AB]">
              No notifications yet. Likes, comments and new followers will show up here.
            </p>
          ) : (
            <ul className="rounded-[28px] border border-[#C4DACE] bg-white px-6 py-4 dark:border-[#1B2840] dark:bg-[#0b1325]">
              {notifications.map((n) => (
                <li
                  key={n.id}
                  className="border-b border-[#C4DACE] last:border-b-0 dark:border-[#1B2840]"
                >
                  <Link
                    to={`/profile/${n.fromUserId}`}
                    className="flex items-center gap-4 py-5"
                  >
                    <div
                      aria-hidden="true"
                      className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] font-bold text-[#0b1325]"
                    >
                      {getInitials(n.fromName)}
                    </div>
                    <p className="min-w-0 flex-1 break-words">
                      <b>{n.fromName}</b> {describe(n)}
                    </p>
                    <span className="shrink-0 text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
                      {timeAgo(n.createdAt)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </main>
      </div>
    </div>
  );
}

export default NotificationsPage;