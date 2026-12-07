import { NavLink } from "react-router-dom";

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
            `whitespace-nowrap rounded-2xl px-5 py-3 text-[17px] text-[#0b1325] hover:bg-[#D3E5DC] dark:hover:bg-[#16233B] ${
              isActive ? "bg-[#D3E5DC] font-bold dark:bg-[#0b1325] dark:text-[#a9cdbe]" : "dark:text-[#E9F1EC]"
            }`
          }
        >
          {link.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default AppSidebar