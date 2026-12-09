import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");

  useEffect(() => {
    if (!user) return;
    getDoc(doc(db, "users", user.uid)).then((snap) => {
      const data = snap.data() || {};
      setName(data.name || user.displayName || "");
      setLocation(data.location || "");
      setBio(data.bio || "");
    });
  }, [user]);


function SettingsPage() {
   return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1100px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr] md:px-1">
        <AppSidebar />

        <main className="min-w-0">
          <h1 className="font-serif text-4xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
            Settings
          </h1>
                              <section className="mt-5 rounded-3xl border border-[#C4DACE] bg-white p-7 dark:border-[#1B2840] dark:bg-[#0b1325]">
            <h2 className="font-serif text-2xl font-bold text-[#0b1325] dark:text-[#E9F1EC]">
              Profile
            </h2>
            <p className="mt-1 text-[#3E4B5C] dark:text-[#9FB5AB]">
              This is how people see you on Hisani.
            </p>

            <form>
              <label className="mt-5 block text-sm font-bold text-[#0b1325] dark:text-[#E9F1EC]">
                Display name
              value={name}
onChange={(e) => setName(e.target.value)}
              </label>

              <label className="mt-5 block text-sm font-bold text-[#0b1325] dark:text-[#E9F1EC]">
                Location
              value={location}
onChange={(e) => setLocation(e.target.value)}
              </label>

              <label className="mt-5 block text-sm font-bold text-[#0b1325] dark:text-[#E9F1EC]">
                Bio
               value={bio}
onChange={(e) => setBio(e.target.value)}
              </label>

              <button
                type="submit"
                className="mt-6 rounded-full bg-[#f2b53a] px-6 py-3 font-bold text-[#0b1325] hover:brightness-95"
              >
                Save changes
              </button>
            </form>
          </section>
        </main>
      </div>
    </div>
  );
}

export default SettingsPage;