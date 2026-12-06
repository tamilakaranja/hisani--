import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import StoriesRow from "../components/StoriesRow";
import PostCard from "../components/PostCard";
function HomePage() {
  return (
     <div className="min-h-screen bg-[#EEF5F1]">
      <AppTopBar />

   <div className="mx-auto grid max-w-[1100px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr] md:px-1">
        <AppSidebar />

        <main>
          <p className="text-[#0b1325]"><StoriesRow /></p>
          <PostCard/>
          
        </main>
      </div>
    </div>
  );
}

export default HomePage;