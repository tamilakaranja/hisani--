import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

function HomePage() {
  return (
    <div className="min-h-screen bg-[#EEF5F1]">
      <AppTopBar />




      <div>
        <AppSidebar/>


        <main>
           <p>Feed goes here</p> 
        </main>
      </div>
    </div>
  );
}

export default HomePage;