import useTheme from "../darktheme/useDarkTheme";
import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import CampaignModal from "./CampaignModal";
import { Link } from "react-router-dom";
import UserAvatar from "./UserAvatar";
import useAuthUser from "../hooks/useAuthUser";

function AppTopBar() {
  const [isOpen, setIsOpen] = useState(false);
  const user = useAuthUser();
  const { user: authUser } = useAuth();
  const [unread, setUnread] = useState(0);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    if (!authUser) return;

    const q = query(
      collection(db, "notifications"),
      where("toUserId", "==", authUser.uid)
    );

    return onSnapshot(q, (snapshot) => {
      setUnread(snapshot.docs.filter((d) => !d.data().read).length);
    });
  }, [authUser]);

  return (
    <header className="flex items-center gap-4 border-b border-[#C4DACE] bg-white px-4 py-3 md:px-12 dark:border-[#1B2840] dark:bg-[#0b1325]">
      <a href="/home" className="text-2xl font-bold text-[#0b1325] dark:text-[#a9cdbe]">Hisani</a>

      <span className="flex-1" />

      <button
        type="button"
        onClick={toggleTheme}
        aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
        className="flex h-11 w-11 items-center justify-center rounded-full border border-[#8FB0A0] bg-white text-[#0b1325] hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:bg-[#0b1325] dark:text-[#E9F1EC] dark:hover:bg-[#16233B]"
      >
        {theme === "dark" ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
          </svg>
        ) : (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        )}
      </button>

      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Start a campaign"
        className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#f2b53a] px-3.5 font-bold text-[#0b1325] transition hover:bg-[#F7D98F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2b53a] sm:px-5"
      >
        <span aria-hidden="true" className="text-xl leading-none">+</span>
        <span className="hidden sm:inline">Start a campaign</span>
      </button>

      <Link
        to="/notifications"
        aria-label="Notifications"
        className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#8FB0A0] bg-white text-[#0b1325] hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:bg-[#0b1325] dark:text-[#E9F1EC] dark:hover:bg-[#16233B]"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.7 21a2 2 0 0 1-3.4 0" />
        </svg>

        {unread > 0 && (
          <span className="absolute -right-1 -top-1 rounded-full bg-[#f2b53a] px-1.5 text-[11px] font-bold text-[#0b1325]">
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </Link>

      <Link
        to="/profile"
        aria-label="Your profile"
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b1325] font-bold text-white transition hover:opacity-80 dark:bg-[#a9cdbe] dark:text-[#0b1325]"
      >
        <UserAvatar user={user} />
      </Link>

      {isOpen && <CampaignModal onClose={() => setIsOpen(false)} />}
    </header>
  );
}

export default AppTopBar;