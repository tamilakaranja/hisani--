import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import StoriesRow from "../components/StoriesRow";
import PostCard from "../components/PostCard";
import { useState, useEffect } from "react";
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import CreatePost from "../components/CreatePost";





function HomePage() {
  const [posts, setPosts] = useState([]);

useEffect(() => {
  const q = query(collection(db, "posts"), orderBy("createdAt", "desc"));

  const unsubscribe = onSnapshot(q, (snapshot) => {
    setPosts(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
  });

  return unsubscribe;
}, []);
  return (
     <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

   <div className="mx-auto grid max-w-[1100px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr] md:px-1">
        <AppSidebar />

        <main>
        
     <StoriesRow />
  <CreatePost />
  {posts.length === 0 && (
  <p className="mt-5 rounded-3xl border border-[#C4DACE] bg-white p-10 text-center text-[#3E4B5C] dark:border-[#1B2840] dark:bg-[#0b1325] dark:text-[#9FB5AB]">
    No posts yet. Be the first to share something.
  </p>
)}
  {posts.map((post) => (
    <PostCard key={post.id} post={post} />
  ))}     
        </main>
      </div>
    </div>
  );
}

export default HomePage;