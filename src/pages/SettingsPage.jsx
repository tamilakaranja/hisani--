import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

function SettingsPage() {
  return (
    <div>
      <AppTopBar />

      <div>
        <AppSidebar />

        <main>
          <h1>Settings</h1>
        </main>
      </div>
    </div>
  );
}

export default SettingsPage;