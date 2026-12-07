import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

const notifications = [
  { id: 1, initials: "HS", text: "Hope Springs posted a progress report on Clean water for Turkana", time: "2h" },
  { id: 2, initials: "MH", text: "Mama's Hands Foundation thanked you for your donation", time: "5h" },
  { id: 3, initials: "KJ", text: "Kijani Youth started following you", time: "Yesterday" },
  { id: 4, initials: "AW", text: "Amina Wanjiru liked your story", time: "Yesterday" },
];


function NotificationsPage() {
  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1180px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="text-[#0b1325] dark:text-[#E9F1EC]">
          <h1 className="mb-4 text-4xl font-bold">Notifications</h1>

          
          <ul className="rounded-[28px] border border-[#C4DACE] bg-white px-6 py-4 dark:border-[#1B2840] dark:bg-[#0b1325]">
            {notifications.map((n) => (
              <li
                key={n.id}
                className="flex items-center gap-4 border-b border-[#C4DACE] py-5 last:border-b-0 dark:border-[#1B2840]"
              >
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] font-bold text-[#0b1325]"
                >
                  {n.initials}
                </div>
                <p className="min-w-0 flex-1">{n.text}</p>
                <span className="shrink-0 text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
                  {n.time}
                </span>
              </li>
            ))}
          </ul>
        </main>
      </div>
    </div>
  );
}

export default NotificationsPage;