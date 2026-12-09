import { useEffect, useState } from "react";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

function SettingsPage() {
  const { user } = useAuth();
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [bio, setBio] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!user) return;
    getDoc(doc(db, "users", user.uid)).then((snap) => {
      const data = snap.data() || {};
      setName(data.name || user.displayName || "");
      setLocation(data.location || "");
      setBio(data.bio || "");
    });
  }, [user]);

  async function handleSave(e) {
    e.preventDefault();
    if (!user) return;

    setSaving(true);
    setSaved(false);
    try {
      await setDoc(
        doc(db, "users", user.uid),
        { name: name.trim(), location: location.trim(), bio: bio.trim() },
        { merge: true }
      );
      setSaved(true);
    } catch (err) {
      console.error(err);
      alert("Couldn't save your changes. Try again.");
    }
    setSaving(false);
  }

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

            <form onSubmit={handleSave}>
              <label className="mt-5 block text-sm font-bold text-[#0b1325] dark:text-[#E9F1EC]">
                Display name
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-[#C4DACE] bg-white px-4 text-base font-normal text-[#0b1325] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b53a] dark:border-[#1B2840] dark:bg-[#060d1c] dark:text-[#E9F1EC]"
                />
              </label>

              <label className="mt-5 block text-sm font-bold text-[#0b1325] dark:text-[#E9F1EC]">
                Location
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="mt-2 h-12 w-full rounded-2xl border border-[#C4DACE] bg-white px-4 text-base font-normal text-[#0b1325] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b53a] dark:border-[#1B2840] dark:bg-[#060d1c] dark:text-[#E9F1EC]"
                />
              </label>

              <label className="mt-5 block text-sm font-bold text-[#0b1325] dark:text-[#E9F1EC]">
                Bio
                <textarea
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="mt-2 h-24 w-full resize-none rounded-2xl border border-[#C4DACE] bg-white px-4 py-3 text-base font-normal text-[#0b1325] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f2b53a] dark:border-[#1B2840] dark:bg-[#060d1c] dark:text-[#E9F1EC]"
                />
              </label>

              <button
                type="submit"
                disabled={saving}
                className="mt-6 rounded-full bg-[#f2b53a] px-6 py-3 font-bold text-[#0b1325] hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? "Saving..." : "Save changes"}
              </button>

              {saved && (
                <p
                  role="status"
                  className="mt-3 text-sm font-bold text-green-700 dark:text-green-400"
                >
                  Saved
                </p>
              )}
            </form>
          </section>
                    <section>
            <h2>Account &amp; security</h2>
            <p>Keep your account safe.</p>

            <div>
              <label>
                Email
                <input type="email" value={user?.email || ""} readOnly />
              </label>
              {user?.emailVerified && <span>Verified</span>}
            </div>

            <form>
              <label>
                Current password
                <input type="password" />
              </label>

              <label>
                New password
                <input type="password" />
              </label>

              <label>
                Confirm new password
                <input type="password" />
              </label>

              <button type="submit">Update password</button>
            </form>

            <button type="button">Log out</button>
          </section>
        </main>
      </div>
    </div>
  );
}

export default SettingsPage;