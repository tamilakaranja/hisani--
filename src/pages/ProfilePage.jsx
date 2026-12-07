import { useState } from "react";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";

const startingPosts = [
  { id: 1, time: "2h", text: "Delivered school supplies to 40 children in Kibera today. Thank you all for the support.", pinned: true, image: true, likes: 24, comments: 6 },
  { id: 2, time: "Yesterday", type: "donation", title: "You donated KES 5,000", detail: "School feeding programme · Receipt sent" },
];

const donations = [
  { id: 1, who: "Mama's Hands Foundation", what: "School feeding programme", amount: "KES 5,000", when: "Yesterday" },
  { id: 2, who: "Hope Springs", what: "Clean water for Turkana", amount: "KES 2,000", when: "Last week" },
  { id: 3, who: "Kijani Youth", what: "Tree planting day", amount: "KES 1,000", when: "2 weeks ago" },
];

const following = [
  { id: 1, initials: "MH", name: "Mama's Hands Foundation", kind: "Charity" },
  { id: 2, initials: "HS", name: "Hope Springs", kind: "Charity" },
  { id: 3, initials: "KJ", name: "Kijani Youth", kind: "Charity" },
  { id: 4, initials: "JK", name: "Joy Kamau", kind: "Supporter" },
  { id: 5, initials: "DO", name: "Daniel Otieno", kind: "Supporter" },
];

function ProfilePage() {
  const [tab, setTab] = useState("posts");
  const [posts, setPosts] = useState(startingPosts);
  const [draft, setDraft] = useState("");

  function handlePost(e) {
    e.preventDefault();
    if (draft.trim() === "") return;
    const newPost = { id: Date.now(), time: "Just now", text: draft.trim(), likes: 0, comments: 0 };
    setPosts([newPost, ...posts]);
    setDraft("");
    setTab("posts");
  }
  
  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1180px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main className="grid items-start gap-6 text-[#0b1325] lg:grid-cols-[1fr_300px] dark:text-[#E9F1EC]">
          <div className="flex min-w-0 flex-col gap-5">

         
            <section className="overflow-hidden rounded-[28px] border border-[#C4DACE] bg-white dark:border-[#1B2840] dark:bg-[#0b1325]">
              <div className="h-[170px] bg-gradient-to-r from-[#A9CDBE] to-[#F7DA8E] dark:from-[#2F5A4A] dark:to-[#8A6A1F]" />

              <div className="px-6 pb-7 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="relative -mt-[58px] h-[116px] w-[116px]">
                    <div className="flex h-full w-full items-center justify-center rounded-full border-[6px] border-[#f2b53a] bg-[#0b1325] font-serif text-[40px] font-extrabold text-white ring-[5px] ring-white dark:ring-[#0b1325]">
                      AW
                    </div>
                    <button
                      type="button"
                      aria-label="Add to your story"
                      className="absolute -right-0.5 bottom-0.5 flex h-[38px] w-[38px] items-center justify-center rounded-full border-[3px] border-white bg-[#f2b53a] hover:brightness-95 dark:border-[#0b1325]"
                    >
                      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" stroke="#0b1325" strokeWidth="3" strokeLinecap="round" fill="none" />
                      </svg>
                    </button>
                  </div>

                  <div className="flex gap-2.5">
                    <button
                      type="button"
                      className="rounded-full border border-[#8FB0A0] px-5 py-3 text-sm font-bold hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:hover:bg-[#16233B]"
                    >
                      Edit profile
                    </button>
                    <button
                      type="button"
                      className="rounded-full bg-[#f2b53a] px-5 py-3 text-sm font-bold text-[#0b1325] hover:brightness-95"
                    >
                      Share profile
                    </button>
                  </div>
                </div>

                <h1 className="mt-3 font-serif text-4xl font-bold">Amina Wanjiru</h1>
                <p className="mt-1 text-[#3E4B5C] dark:text-[#9FB5AB]">Nairobi · Volunteer</p>
                <p className="mt-2 italic text-[#3E4B5C] dark:text-[#9FB5AB]">
                  Add a short bio so people know your story.
                </p>

                <div className="mt-3 flex flex-wrap gap-2 text-[13px] font-bold text-[#0b1325]">
                  <span className="rounded-full bg-[#F7DA8E] px-3.5 py-1.5">Kibera Hero</span>
                  <span className="rounded-full bg-[#E3DCFB] px-3.5 py-1.5">5-week giving streak</span>
                  <span className="rounded-full bg-[#D3E5DC] px-3.5 py-1.5">Verified volunteer</span>
                </div>

                <div role="group" aria-label="Profile sections" className="mt-5 flex flex-wrap gap-7">
                  {[
                    { key: "posts", label: "Posts", count: posts.length },
                    { key: "donations", label: "Donations", count: donations.length },
                    { key: "following", label: "Following", count: following.length },
                  ].map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      aria-pressed={tab === t.key}
                      onClick={() => setTab(t.key)}
                      className={`py-1 text-base ${
                        tab === t.key
                          ? "underline decoration-[#f2b53a] decoration-2 underline-offset-[7px]"
                          : ""
                      }`}
                    >
                      <b>{t.count}</b> {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </section> 

            
            <form
              onSubmit={handlePost}
              className="rounded-[28px] border border-[#C4DACE] bg-white p-5 dark:border-[#1B2840] dark:bg-[#0b1325]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0b1325] font-bold text-white dark:bg-[#a9cdbe] dark:text-[#0b1325]">
                  AW
                </div>
                <input
                  type="text"
                  aria-label="Write a post"
                  placeholder="Share an update from the field..."
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  className="min-w-0 flex-1 rounded-full border border-[#8FB0A0] bg-white px-5 py-3 text-[#0b1325] placeholder-gray-500 focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black dark:text-[#E9F1EC]"
                />
              </div>

              <div className="mt-3.5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  className="rounded-full border border-[#8FB0A0] px-4 py-2 text-sm hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:hover:bg-[#16233B]"
                >
                  Add photo
                </button>
                <button
                  type="button"
                  className="rounded-full border border-[#8FB0A0] px-4 py-2 text-sm hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:hover:bg-[#16233B]"
                >
                  Tag a campaign
                </button>
                <button
                  type="button"
                  className="rounded-full border border-[#8FB0A0] px-4 py-2 text-sm hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:hover:bg-[#16233B]"
                >
                  Feeling grateful
                </button>
                <span className="flex-1" />
                <button
                  type="submit"
                  className="rounded-full bg-[#f2b53a] px-6 py-2.5 text-sm font-bold text-[#0b1325] hover:brightness-95"
                >
                  Post
                </button>
              </div>
            </form>


                     {tab === "donations" && (
              <section className="rounded-[28px] border border-[#C4DACE] bg-white px-6 py-3 dark:border-[#1B2840] dark:bg-[#0b1325]">
                <h2 className="py-3 font-serif text-xl font-bold">Your donations</h2>
                {donations.map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center gap-3.5 border-t border-[#E3EEE8] py-4 dark:border-[#1B2840]"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#A9CDBE] font-bold text-[#0b1325]"
                    >
                      ✓
                    </span>
                    <div className="min-w-0 flex-1">
                      <b>{d.who}</b>
                      <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">{d.what}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <b>{d.amount}</b>
                      <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">{d.when}</p>
                    </div>
                  </div>
                ))}
              </section>
            )}

            {tab === "following" && (
              <section className="rounded-[28px] border border-[#C4DACE] bg-white px-6 py-3 dark:border-[#1B2840] dark:bg-[#0b1325]">
                <h2 className="py-3 font-serif text-xl font-bold">People and charities you follow</h2>
                {following.map((f) => (
                  <div
                    key={f.id}
                    className="flex items-center gap-3.5 border-t border-[#E3EEE8] py-4 dark:border-[#1B2840]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] font-bold text-[#0b1325]">
                      {f.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <b>{f.name}</b>
                      <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">{f.kind}</p>
                    </div>
                    <button
                      type="button"
                      className="rounded-full border border-[#8FB0A0] px-4 py-2 text-sm hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:hover:bg-[#16233B]"
                    >
                      Following
                    </button>
                  </div>
                ))}
              </section>
            )}

 
              </div>
       
                 <aside className="flex flex-col gap-5">
            <section className="rounded-[28px] bg-[#0b1325] p-6 text-white dark:border dark:border-[#1B2840]">
              <p className="text-sm opacity-75">Your impact</p>
              <h2 className="mt-1 font-serif text-5xl font-bold text-[#f2b53a]">40</h2>
              <p>children reached in Kibera this term</p>
              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-white/20">
                <div className="h-full w-[40%] bg-[#f2b53a]"></div>
              </div>
              <p className="mt-2 text-[13px] opacity-75">Next goal: 100 children</p>
            </section>

            <section className="rounded-[28px] border border-[#C4DACE] bg-white p-6 dark:border-[#1B2840] dark:bg-[#0b1325]">
              <h2 className="font-serif text-xl font-bold">Giving streak</h2>
              <div className="mt-3.5 flex gap-2">
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <span
                    key={n}
                    className={`h-6 w-6 rounded-full ${
                      n <= 5 ? "bg-[#f2b53a]" : "border-2 border-dashed border-[#8FB0A0]"
                    }`}
                  ></span>
                ))}
              </div>
              <p className="mt-2.5 text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
                5 weeks in a row. Give this week to keep it going.
              </p>
            </section>
          </aside>npm install firebase
        </main>
      </div>
    </div>
  );
}

export default ProfilePage;