import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

function ExplorePage() {
  return (
    <div>
      <AppTopBar />

      <div>
        <AppSidebar />

        <main>
          <h1>Explore causes</h1>
        </main>
      </div>
    </div>
  );
}

export default ExplorePage;