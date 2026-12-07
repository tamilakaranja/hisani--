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