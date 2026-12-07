import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import CategoryChips from "../components/CategoryChips";
import { useState } from "react";

function ExplorePage() {
  return (
    <div>
      <AppTopBar />

      <div>
        <AppSidebar />

        <main>
          <h1>Explore causes</h1>


          <CategoryChips
            selected={selectedCategory}
            onSelect={setSelectedCategory}
          />


          <p>Selected: {selectedCategory}</p>
        </main>
      </div>
    </div>
  );
}

export default ExplorePage;