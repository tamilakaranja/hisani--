import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  addDoc,
  arrayRemove,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";

const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
const DAY = 24 * 60 * 60 * 1000;

async function uploadToCloudinary(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: formData }
  );

  const data = await res.json();
  if (!res.ok) throw new Error(data?.error?.message || "Image upload failed");
  return data.secure_url;
}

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

function Avatar({ person }) {
  return person?.photoURL ? (
    <img
      src={person.photoURL}
      alt={person.name || ""}
      className="h-full w-full rounded-full object-cover"
    />
  ) : (
    <div className="flex h-full w-full items-center justify-center rounded-full bg-[#0b1325] font-bold text-white dark:bg-[#a9cdbe] dark:text-[#0b1325]">
      {getInitials(person?.name)}
    </div>
  );
}
function StoryViewer({ person, stories, isMine, onClose }) {
  const { user } = useAuth();
  const [index, setIndex] = useState(0);
  const [comments, setComments] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState("");

  const story = stories[index];
  const liked = story?.likedBy?.includes(user?.uid);

  function next() {
    if (index < stories.length - 1) setIndex(index + 1);
    else onClose();
  }

  function prev() {
    if (index > 0) setIndex(index - 1);
  }

  useEffect(() => {
    if (showComments) return;
    const timer = setTimeout(next, 5000);
    return () => clearTimeout(timer);
  }, [index, showComments]);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        if (showComments) setShowComments(false);
        else onClose();
        return;
      }
      if (showComments) return;
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  useEffect(() => {
    if (!story) return;
    const q = query(
      collection(db, "stories", story.id, "comments"),
      orderBy("createdAt", "asc")
    );
    return onSnapshot(
      q,
      (snapshot) => {
        setComments(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      (error) => console.error("Story comments error:", error)
    );
  }, [story?.id]);

  async function handleLike() {
    if (!user || !story) return;
    try {
      await updateDoc(doc(db, "stories", story.id), {
        likedBy: liked ? arrayRemove(user.uid) : arrayUnion(user.uid),
      });
    } catch (err) {
      console.error("Failed to like story:", err);
    }
  }

  async function handleComment(e) {
    e.preventDefault();
    if (!commentText.trim() || !user) return;
    try {
      await addDoc(collection(db, "stories", story.id, "comments"), {
        text: commentText.trim(),
        authorId: user.uid,
        authorName: user.displayName || user.email.split("@")[0],
        createdAt: serverTimestamp(),
      });
      setCommentText("");
    } catch (err) {
      console.error("Story comment failed:", err);
      alert("Couldn't post your comment. Check the console for details.");
    }
  }

  async function handleDelete() {
    if (!window.confirm("Delete this story?")) return;
    try {
      await deleteDoc(doc(db, "stories", story.id));
      onClose();
    } catch (err) {
      console.error(err);
      alert("Couldn't delete the story. Try again.");
    }
  }

  if (!story) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black"
      role="dialog"
      aria-label={`${person?.name || "Member"}'s story`}
    >
      <div className="relative flex h-full w-full max-w-[460px] flex-col">
        <div className="absolute left-0 right-0 top-0 z-10 flex gap-1 px-3 pt-3">
          {stories.map((s, i) => (
            <div key={s.id} className="h-1 flex-1 rounded-full bg-white/30">
              <div
                className={`h-full rounded-full bg-white ${
                  i <= index ? "w-full" : "w-0"
                }`}
                style={
                  i === index && !showComments
                    ? { animation: "story-progress 5s linear" }
                    : undefined
                }
              />
            </div>
          ))}
        </div>

        <div className="absolute left-0 right-0 top-4 z-10 flex items-center gap-3 px-4 pt-3">
          <div className="h-10 w-10 shrink-0">
            <Avatar person={person} />
          </div>

          <div className="min-w-0 flex-1 text-white">
            <b className="block truncate">{person?.name || "Member"}</b>
            <span className="text-xs opacity-75">
              {story.createdAt
                ? story.createdAt
                    .toDate()
                    .toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
                : "Just now"}
            </span>
          </div>

          {isMine && (
            <button
              type="button"
              onClick={handleDelete}
              className="rounded-full bg-white/15 px-3 py-1.5 text-sm font-semibold text-white hover:bg-white/25"
            >
              Delete
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            aria-label="Close story"
            className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6 6 18" />
            </svg>
          </button>
        </div>

        <img
          key={story.id}
          src={story.imageUrl}
          alt="Story"
          className="h-full w-full object-contain"
        />

        <button
          type="button"
          aria-label="Previous story"
          onClick={prev}
          className="absolute bottom-0 left-0 top-24 w-1/3"
        />
        <button
          type="button"
          aria-label="Next story"
          onClick={next}
          className="absolute bottom-0 right-0 top-24 w-2/3"
        />

        {story.caption && (
          <p className="pointer-events-none absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent px-5 pb-20 pt-16 text-center text-white">
            {story.caption}
          </p>
        )}

        <div className="absolute bottom-4 left-4 z-10 flex gap-2">
          <button
            type="button"
            onClick={handleLike}
            aria-label={liked ? "Unlike story" : "Like story"}
            className={`flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold hover:bg-white/25 ${
              liked ? "text-red-500" : "text-white"
            }`}
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
            </svg>
            {story.likedBy?.length || 0}
          </button>

          <button
            type="button"
            onClick={() => setShowComments(true)}
            aria-label="Comments"
            className="flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/25"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
            </svg>
            {comments.length}
          </button>
        </div>

        {showComments && (
          <div className="absolute bottom-0 left-0 right-0 z-20 flex max-h-[65%] flex-col rounded-t-3xl bg-white dark:bg-[#0b1325]">
            <div className="flex items-center justify-between px-5 py-3">
              <b className="text-[#0b1325] dark:text-[#E9F1EC]">Comments</b>
              <button
                type="button"
                onClick={() => setShowComments(false)}
                className="rounded-full px-3 py-1 text-sm font-semibold text-[#3E4B5C] hover:bg-[#EEF5F1] dark:text-[#9FB5AB] dark:hover:bg-[#16233B]"
              >
                Close
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 pb-3">
              {comments.length === 0 && (
                <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
                  No comments yet. Be the first to reply.
                </p>
              )}
              {comments.map((c) => (
                <div key={c.id} className="rounded-2xl bg-[#EEF5F1] px-4 py-2.5 dark:bg-[#16233B]">
                  <b className="text-sm text-[#0b1325] dark:text-[#E9F1EC]">{c.authorName}</b>
                  <p className="break-words text-[#0b1325] dark:text-[#E9F1EC]">{c.text}</p>
                </div>
              ))}
            </div>

            <form onSubmit={handleComment} className="flex items-center gap-3 border-t border-[#C4DACE] p-4 dark:border-[#1B2840]">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment"
                className="min-w-0 flex-1 rounded-full border border-[#8FB0A0] bg-white px-5 py-2.5 text-[#0b1325] placeholder-gray-500 focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black dark:text-[#E9F1EC]"
              />
              <button
                type="submit"
                className="rounded-full bg-[#f2b53a] px-5 py-2.5 text-sm font-bold text-[#0b1325] hover:brightness-95"
              >
                Send
              </button>
            </form>
          </div>
        )}
      </div>

      <style>{`
        @keyframes story-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
function StoriesRow() {
  
  const { user } = useAuth();
  const navigate = useNavigate();

  const [followingIds, setFollowingIds] = useState([]);
  const [profiles, setProfiles] = useState({});
  const [uploading, setUploading] = useState(false);
  const [stories, setStories] = useState([]);
  const [viewing, setViewing] = useState(null);
  const [draft, setDraft] = useState(null);
const [caption, setCaption] = useState("");

  useEffect(() => {
    if (!user) return;
    return onSnapshot(doc(db, "users", user.uid), (snap) => {
      setFollowingIds(snap.data()?.following || []);
    });
  }, [user]);

  const idsKey = user ? [user.uid, ...followingIds].slice(0, 30).join(",") : "";

  useEffect(() => {
    if (!idsKey) return;
    let cancelled = false;

    Promise.all(
      idsKey.split(",").map(async (id) => {
        const snap = await getDoc(doc(db, "users", id));
        return [id, { id, ...(snap.data() || {}) }];
      })
    )
      .then((entries) => {
        if (!cancelled) setProfiles(Object.fromEntries(entries));
      })
      .catch((err) => console.error("Stories profiles error:", err));

    return () => {
      cancelled = true;
    };
  }, [idsKey]);

  useEffect(() => {
    if (!idsKey) return;

    const q = query(
      collection(db, "stories"),
      where("authorId", "in", idsKey.split(","))
    );

    return onSnapshot(
      q,
      (snapshot) => {
        setStories(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
      },
      (error) => console.error("Stories error:", error)
    );
  }, [idsKey]);

  const storiesByAuthor = useMemo(() => {
    const cutoff = Date.now() - DAY;
    const groups = {};

    stories
      .filter((s) => (s.createdAt?.toMillis() ?? Date.now()) > cutoff)
      .sort(
        (a, b) =>
          (a.createdAt?.toMillis() ?? Date.now()) -
          (b.createdAt?.toMillis() ?? Date.now())
      )
      .forEach((s) => {
        (groups[s.authorId] ||= []).push(s);
      });

    return groups;
  }, [stories]);

   function handleAddStory(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    setDraft({ file, preview: URL.createObjectURL(file) });
    setCaption("");
  }

  function cancelDraft() {
    if (draft) URL.revokeObjectURL(draft.preview);
    setDraft(null);
    setCaption("");
  }

  async function handleShareStory() {
    if (!draft || !user) return;

    setUploading(true);
    try {
      const imageUrl = await uploadToCloudinary(draft.file);
      await addDoc(collection(db, "stories"), {
        authorId: user.uid,
        authorName: user.displayName || user.email.split("@")[0],
        imageUrl,
        caption: caption.trim(),
        createdAt: serverTimestamp(),
        expiresAt: Timestamp.fromMillis(Date.now() + DAY),
      });
      cancelDraft();
    } catch (err) {
      console.error("Failed to add story:", err);
      alert("Couldn't add your story. Check the console for details.");
    } finally {
      setUploading(false);
    }
  }
  if (!user) return null;

  const me = profiles[user.uid] || {
    name: user.displayName,
    photoURL: user.photoURL,
  };

  const myStories = storiesByAuthor[user.uid] || [];
const viewingStories = viewing ? storiesByAuthor[viewing] || [] : [];
const viewingPerson = viewing === user.uid ? me : profiles[viewing];
  const people = followingIds
    .map((id) => profiles[id])
    .filter(Boolean)
    .sort(
      (a, b) =>
        (storiesByAuthor[b.id]?.length ? 1 : 0) -
        (storiesByAuthor[a.id]?.length ? 1 : 0)
    );

  return (
    <section
      aria-label="Stories"
      className="flex gap-6 overflow-x-auto rounded-3xl border border-[#C4DACE] bg-white px-6 py-5 dark:border-[#1B2840] dark:bg-[#0b1325]"
    >
      <div className="relative w-[84px] shrink-0 text-center">
        <div
          role="button"
          onClick={() => myStories.length > 0 && setViewing(user.uid)}
          className={`mx-auto mb-1.5 h-[72px] w-[72px] rounded-full border-[3px] p-[3px] ${
            myStories.length > 0
              ? "border-[#f2b53a]"
              : "border-[#C4DACE] dark:border-[#2A3A55]"
          }`}
        >
          <Avatar person={me} />
        </div>

        <label
          title="Add to your story"
          className="absolute right-[6px] top-[48px] flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border-2 border-white bg-[#f2b53a] text-[#0b1325] hover:brightness-95 dark:border-[#0b1325]"
        >
          {uploading ? (
            <span className="text-xs font-bold">...</span>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          )}
          <span className="sr-only">Add to your story</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleAddStory}
            disabled={uploading}
            className="hidden"
          />
        </label>

        <span className="block truncate text-[13px] text-[#3E4B5C] dark:text-[#9FB5AB]">
          {uploading ? "Uploading..." : "Your story"}
        </span>
      </div>

      {people.map((person) => (
        <button
          key={person.id}
          type="button"
          onClick={() =>
            storiesByAuthor[person.id]?.length
              ? setViewing(person.id)
              : navigate(`/profile/${person.id}`)
          }
          className="w-[84px] shrink-0 text-center"
        >
          <div
            className={`mx-auto mb-1.5 h-[72px] w-[72px] rounded-full border-[3px] p-[3px] ${
              storiesByAuthor[person.id]?.length
                ? "border-[#f2b53a]"
                : "border-[#C4DACE] dark:border-[#2A3A55]"
            }`}
          >
            <Avatar person={person} />
          </div>
          <span className="block truncate text-[13px] text-[#3E4B5C] dark:text-[#9FB5AB]">
            {person.name || "Member"}
          </span>
        </button>
      ))}
      {draft && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          role="dialog"
          aria-label="New story"
        >
          <div className="w-full max-w-[420px] overflow-hidden rounded-3xl bg-white dark:bg-[#0b1325]">
            <img
              src={draft.preview}
              alt="Story preview"
              className="max-h-[60vh] w-full bg-black object-contain"
            />

            <div className="p-4">
              <input
                type="text"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                maxLength={150}
                placeholder="Add a caption..."
                className="w-full rounded-full border border-[#8FB0A0] bg-white px-5 py-2.5 text-[#0b1325] placeholder-gray-500 focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black dark:text-[#E9F1EC]"
              />

              <div className="mt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={cancelDraft}
                  disabled={uploading}
                  className="rounded-full px-5 py-2.5 text-sm font-bold text-[#3E4B5C] hover:bg-[#EEF5F1] dark:text-[#9FB5AB] dark:hover:bg-[#16233B]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleShareStory}
                  disabled={uploading}
                  className="rounded-full bg-[#f2b53a] px-6 py-2.5 text-sm font-bold text-[#0b1325] hover:brightness-95 disabled:opacity-50"
                >
                  {uploading ? "Sharing..." : "Share"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {viewing && viewingStories.length > 0 && (
        <StoryViewer
          key={viewing}
          person={viewingPerson}
          stories={viewingStories}
          isMine={viewing === user.uid}
          onClose={() => setViewing(null)}
        />
      )}
    </section>
  );
}

export default StoriesRow;