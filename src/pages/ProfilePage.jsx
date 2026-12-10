import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { collection, query, where, onSnapshot, doc, getDoc } from "firebase/firestore";
import { db } from "../firebase";
import AppTopBar from "../components/AppTopBar";
import AppSidebar from "../components/AppSidebar";
import PostCard from "../components/PostCard";
import CreatePost from "../components/CreatePost";
import { useAuth } from "../context/AuthContext";
import EditProfileModal from "../components/EditProfileModal";
import { updateProfileImage } from "../utils/profileImages";
import ShareProfileModal from "../components/ShareProfileModal";
import { followUser, unfollowUser } from "../utils/follow";
import { notify, removeNotification } from "../utils/notifications";


function getInitials(name = "") {
  return (
    name
      .trim()
      .split(" ")
      .map((word) => word[0])
      .slice(0, 2)
      .join("")
      .toUpperCase() || "?"
  );
}

function getWeekStreak(donations) {
  const week = 7 * 24 * 60 * 60 * 1000;
  const weeks = new Set(
    donations
      .filter((d) => d.createdAt)
      .map((d) => Math.floor(d.createdAt.toMillis() / week))
  );

  let current = Math.floor(Date.now() / week);
  if (!weeks.has(current)) current -= 1;

  let streak = 0;
  while (weeks.has(current)) {
    streak++;
    current--;
  }
  return streak;
}

function ProfilePage() {
  const { user } = useAuth();
    const { id } = useParams();
  const profileId = id || user?.uid;
  const isOwn = !id || id === user?.uid;
  const [profile, setProfile] = useState({});
const [showEdit, setShowEdit] = useState(false);
const [showShare, setShowShare] = useState(false);
const [myFollowing, setMyFollowing] = useState([]);

const [uploading, setUploading] = useState("");

async function handleImage(e, field) {
  const file = e.target.files[0];
  e.target.value = "";
  if (!file) return;

  setUploading(field);
  try {
    await updateProfileImage(file, field);
  } catch (err) {
    console.error(err);
    alert("Couldn't upload the image. Try again.");
  }
  setUploading("");
}

useEffect(() => {
  if (!profileId) return;
  const unsubscribe = onSnapshot(doc(db, "users", profileId), (snap) => {
    setProfile(snap.data() || {});
  });
  return unsubscribe;
}, [profileId]);

const name = profile.name || (isOwn ? user?.displayName : "") || "Hisani member";
const initials = getInitials(name);


  const [tab, setTab] = useState("posts");
 
  const [posts, setPosts] = useState([]);
  const [donations, setDonations] = useState([]);
  const [following, setFollowing] = useState([]);
  const [followers, setFollowers] = useState([]);

  useEffect(() => {
    if (!profileId) return;

    const q = query(collection(db, "posts"), where("authorId", "==", profileId));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const time = (p) => p.createdAt?.seconds ?? Date.now() / 1000;
      const list = snapshot.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => time(b) - time(a));
      setPosts(list);
    });

    return unsubscribe;
  }, [profileId]);

    useEffect(() => {
    if (!profileId) return;

    const q = query(collection(db, "donations"), where("donorId", "==", profileId));

    return onSnapshot(q, (snapshot) => {
      const time = (d) => d.createdAt?.seconds ?? Date.now() / 1000;
      setDonations(
        snapshot.docs
          .map((d) => ({ id: d.id, ...d.data() }))
          .sort((a, b) => time(b) - time(a))
      );
    });
  }, [profileId]);
    useEffect(() => {
    const ids = profile.following || [];
    if (ids.length === 0) {
      setFollowing([]);
      return;
    }

    let cancelled = false;
    Promise.all(ids.map((uid) => getDoc(doc(db, "users", uid)))).then((snaps) => {
      if (cancelled) return;
      setFollowing(snaps.map((s) => ({ id: s.id, ...s.data() })));
    });

    return () => {
      cancelled = true;
    };
  }, [profile.following?.join(",")]);
useEffect(() => {
  if (!profileId) return;

  const q = query(
    collection(db, "users"),
    where("following", "array-contains", profileId)
  );

  return onSnapshot(
    q,
    (snapshot) => {
      setFollowers(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    (error) => console.error("Followers error:", error)
  );
}, [profileId]);
  useEffect(() => {
    if (!user) return;

    return onSnapshot(doc(db, "users", user.uid), (snap) => {
      setMyFollowing(snap.data()?.following || []);
    });
  }, [user]); 

  const isFollowing = myFollowing.includes(profileId);
  const totalGiven = donations.reduce((sum, d) => sum + Number(d.amount || 0), 0);
  const campaignsSupported = new Set(donations.map((d) => d.campaignName)).size;
  const streak = getWeekStreak(donations);
  function handleFollow() {
    const notificationId = `follow_${user.uid}_${profileId}`;

    if (isFollowing) {
      unfollowUser(user.uid, profileId);
      removeNotification(notificationId);
    } else {
      followUser(user.uid, profileId);
      notify({ toUserId: profileId, type: "follow", id: notificationId });
    }
  }

  return (
    <div className="min-h-screen bg-[#EEF5F1] dark:bg-black">
      <AppTopBar />

      <div className="mx-auto grid max-w-[1180px] gap-6 px-4 py-6 md:grid-cols-[200px_1fr]">
        <AppSidebar />

        <main
          className={`text-[#0b1325] dark:text-[#E9F1EC] ${
            isOwn ? "grid items-start gap-6 lg:grid-cols-[1fr_300px]" : ""
          }`}
        >
          <div className="flex min-w-0 flex-col gap-5">
            <section className="overflow-hidden rounded-[28px] border border-[#C4DACE] bg-white dark:border-[#1B2840] dark:bg-[#0b1325]">
              <div className="relative h-[170px] bg-gradient-to-r from-[#A9CDBE] to-[#F7DA8E] dark:from-[#2F5A4A] dark:to-[#8A6A1F]">
  {profile.coverURL && (
    <img src={profile.coverURL} alt="Cover" className="h-full w-full object-cover" />
  )}
  {isOwn && (
  <label className="absolute right-4 top-4 cursor-pointer rounded-full bg-black/60 px-4 py-2 text-sm font-bold text-white hover:bg-black/75">
    <input
      type="file"
      accept="image/*"
      onChange={(e) => handleImage(e, "coverURL")}
      className="hidden"
    />
    {uploading === "coverURL" ? "Uploading..." : "Change cover"}
  </label>
  )}
</div>


              <div className="px-6 pb-7 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                 
                 
                  
            <div className="relative -mt-[58px] h-[116px] w-[116px]">
  {profile.photoURL ? (
    <img
      src={profile.photoURL}
      alt={name}
      className="h-full w-full rounded-full border-[6px] border-[#f2b53a] object-cover ring-[5px] ring-white dark:ring-[#0b1325]"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center rounded-full border-[6px] border-[#f2b53a] bg-[#0b1325] font-serif text-[40px] font-extrabold text-white ring-[5px] ring-white dark:ring-[#0b1325]">
      {initials}
    </div>
  )}
{isOwn && (
  <label
    aria-label="Change profile picture"
    className="absolute -right-0.5 bottom-0.5 flex h-[38px] w-[38px] cursor-pointer items-center justify-center rounded-full border-[3px] border-white bg-[#f2b53a] font-bold text-[#0b1325] hover:brightness-95 dark:border-[#0b1325]"
  >
    <input
      type="file"
      accept="image/*"
      onChange={(e) => handleImage(e, "photoURL")}
      className="hidden"
    />
    {uploading === "photoURL" ? (
      "..."
    ) : (
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M12 5v14M5 12h14" stroke="#0b1325" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    )}
  </label>
 )}
</div>
{isOwn && (
                  <div className="flex gap-2.5">
                   <button
  type="button"
  onClick={() => setShowEdit(true)}
  className="rounded-full border border-[#8FB0A0] px-5 py-3 text-sm font-bold hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:hover:bg-[#16233B]"
>
  Edit profile
</button>
                  <button
  type="button"
  onClick={() => setShowShare(true)}
  className="rounded-full bg-[#f2b53a] px-5 py-3 text-sm font-bold text-[#0b1325] hover:brightness-95"
>
  Share profile
</button>
                  </div>
                  )}
                  {!isOwn && (
  <Link to="/messages" state={{ userId: profileId }}>
    Message
  </Link>
)}
                                  {!isOwn && (
                  <button
                    type="button"
                    onClick={handleFollow}
                    className={`rounded-full px-6 py-3 text-sm font-bold hover:brightness-95 ${
                      isFollowing
                        ? "border border-[#8FB0A0] text-[#0b1325] hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:text-[#E9F1EC] dark:hover:bg-[#16233B]"
                        : "bg-[#f2b53a] text-[#0b1325]"
                    }`}
                  >
                    {isFollowing ? "Following" : "Follow"}
                  </button>
                )}
                </div>

                <h1 className="mt-3 font-serif text-4xl font-bold">{name}</h1>
                {profile.location && (
  <p className="mt-1 text-[#3E4B5C] dark:text-[#9FB5AB]">{profile.location}</p>
)}
<p className="mt-2 text-[#3E4B5C] dark:text-[#9FB5AB]">
  {profile.bio || (
    <span className="italic">Add a short bio so people know your story.</span>
  )}
</p>

                <div role="group" aria-label="Profile sections" className="mt-5 flex flex-wrap gap-7">
                  {[
                    { key: "posts", label: "Posts", count: posts.length },
                    { key: "donations", label: "Donations", count: donations.length },
                    { key: "followers", label: "Followers", count: followers.length },
                    { key: "following", label: "Following", count: (profile.following || []).length },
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
{isOwn && tab === "posts" && <CreatePost />}

{tab === "posts" && (
  <>
    {posts.length === 0 && (
      <p className="rounded-3xl border border-[#C4DACE] bg-white p-10 text-center text-[#3E4B5C] dark:border-[#1B2840] dark:bg-[#0b1325] dark:text-[#9FB5AB]">
        {isOwn ? "You haven't posted yet. Share your first update above." : "No posts yet."}
      </p>
    )}
    {posts.map((post) => (
      <PostCard key={post.id} post={post} />
    ))}
  </>
)}

            {tab === "donations" && (
              <section className="rounded-[28px] border border-[#C4DACE] bg-white px-6 py-3 dark:border-[#1B2840] dark:bg-[#0b1325]">
                <h2 className="py-3 font-serif text-xl font-bold">
                  {isOwn ? "Your donations" : `${name}'s donations`}
                </h2>

                {donations.length === 0 && (
                  <p className="py-4 text-[#3E4B5C] dark:text-[#9FB5AB]">No donations yet.</p>
                )}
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
                      <b>{d.charityName}</b>
                      <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">{d.campaignName}</p>
                    </div>
                    <div className="shrink-0 text-right">
                      <b>KES {Number(d.amount).toLocaleString()}</b>
                      <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
                        {d.createdAt?.toDate().toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                ))}
              </section>
            )}
            {tab === "followers" && (
  <section className="rounded-[28px] border border-[#C4DACE] bg-white px-6 py-3 dark:border-[#1B2840] dark:bg-[#0b1325]">
    <h2 className="py-3 font-serif text-xl font-bold">
      {isOwn ? "Your followers" : `${name}'s followers`}
    </h2>

    {followers.length === 0 && (
      <p className="py-4 text-[#3E4B5C] dark:text-[#9FB5AB]">No followers yet.</p>
    )}

    {followers.map((f) => (
      <Link
        key={f.id}
        to={`/profile/${f.id}`}
        className="flex items-center gap-3.5 border-t border-[#E3EEE8] py-4 dark:border-[#1B2840]"
      >
        {f.photoURL ? (
          <img src={f.photoURL} alt={f.name} className="h-12 w-12 shrink-0 rounded-full object-cover" />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] font-bold text-[#0b1325]">
            {getInitials(f.name)}
          </div>
        )}
        <div className="min-w-0 flex-1">
          <b>{f.name || "Hisani member"}</b>
          {f.location && (
            <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">{f.location}</p>
          )}
        </div>
      </Link>
    ))}
  </section>
)}
            {tab === "following" && (
              <section className="rounded-[28px] border border-[#C4DACE] bg-white px-6 py-3 dark:border-[#1B2840] dark:bg-[#0b1325]">
                <h2 className="py-3 font-serif text-xl font-bold">
                  {isOwn ? "People you follow" : `People ${name} follows`}
                </h2>

                {following.length === 0 && (
                  <p className="py-4 text-[#3E4B5C] dark:text-[#9FB5AB]">
                    Not following anyone yet.
                  </p>
                )}

                {following.map((f) => (
                  <Link
                    key={f.id}
                    to={`/profile/${f.id}`}
                    className="flex items-center gap-3.5 border-t border-[#E3EEE8] py-4 dark:border-[#1B2840]"
                  >
                    {f.photoURL ? (
                      <img
                        src={f.photoURL}
                        alt={f.name}
                        className="h-12 w-12 shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] font-bold text-[#0b1325]">
                        {getInitials(f.name)}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <b>{f.name || "Hisani member"}</b>
                      {f.location && (
                        <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">{f.location}</p>
                      )}
                    </div>
                  </Link>
                ))}
              </section>
                  )}
          </div>

          {isOwn && (
            <aside className="flex flex-col gap-5">
              <section className="rounded-[28px] bg-[#0b1325] p-6 text-white dark:border dark:border-[#1B2840]">
                <p className="text-sm opacity-75">Your impact</p>
                <h2 className="mt-1 font-serif text-5xl font-bold text-[#f2b53a]">
                  KES {totalGiven.toLocaleString()}
                </h2>
                <p>
                  given to {campaignsSupported}{" "}
                  {campaignsSupported === 1 ? "campaign" : "campaigns"}
                </p>
              </section>

              <section className="rounded-[28px] border border-[#C4DACE] bg-white p-6 dark:border-[#1B2840] dark:bg-[#0b1325]">
                <h2 className="font-serif text-xl font-bold">Giving streak</h2>
                <div className="mt-3.5 flex gap-2">
                  {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                    <span
                      key={n}
                      className={`h-6 w-6 rounded-full ${
                        n <= streak ? "bg-[#f2b53a]" : "border-2 border-dashed border-[#8FB0A0]"
                      }`}
                    ></span>
                  ))}
                </div>
                <p className="mt-2.5 text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
                  {streak === 0
                    ? "No streak yet. Give this week to start one."
                    : `${streak} ${streak === 1 ? "week" : "weeks"} in a row. Give this week to keep it going.`}
                </p>
              </section>
            </aside>
          )}
        </main>
      </div>

      {showEdit && (
        <EditProfileModal
          profile={{ name, bio: profile.bio, location: profile.location }}
          onClose={() => setShowEdit(false)}
        />
      )}

      {showShare && (
        <ShareProfileModal
          profile={{ name }}
          onClose={() => setShowShare(false)}
        />
      )}
    </div>
  );
}

export default ProfilePage;