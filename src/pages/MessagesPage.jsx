import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

function MessagesPage() {
  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1180px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="text-[#0b1325] dark:text-[#E9F1EC]">
          <h1>Messages</h1>

          <div>
            <p>Conversation list goes here</p>
            <p>Chat goes here</p>
          </div>
        </main>
      </div>
    </div>
  );
}

export default MessagesPage;