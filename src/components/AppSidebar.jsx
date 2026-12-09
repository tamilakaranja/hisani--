import { NavLink } from "react-router-dom";
import { useUnreadCount } from "../utils/useUnreadCount";



const links = [
  { to: "/home", label: "Home" },
  { to: "/explore", label: "Explore" },
  { to: "/campaigns", label: "Campaigns" },
  { to: "/messages", label: "Messages" },
  { to: "/notifications", label: "Notifications" },
  { to: "/profile", label: "Profile" },
  { to: "/settings", label: "Settings" },
];
function AppSidebar() {
    const unread = useUnreadCount();
  return (
  <nav
  aria-label="Main"
  className="flex gap-1 overflow-x-auto md:sticky md:top-6 md:flex-col md:self-start md:overflow-visible"
>
      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          className={({ isActive }) =>
            `flex items-center justify-between gap-3 whitespace-nowrap rounded-2xl px-5 py-3 text-[17px] text-[#0b1325] hover:bg-[#D3E5DC] dark:hover:bg-[#16233B] ${
              isActive ? "bg-[#D3E5DC] font-bold dark:bg-[#0b1325] dark:text-[#a9cdbe]" : "dark:text-[#E9F1EC]"
            }`
          }
        >
          {link.label}
          {link.to === "/messages" && unread > 0 && (
            <span className="rounded-full bg-[#f2b53a] px-2 py-0.5 text-xs font-bold text-[#0b1325]">
              {unread}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  );
}

export default AppSidebar