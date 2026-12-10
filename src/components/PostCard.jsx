

import { useAuth } from "../context/AuthContext";
import { db } from "../firebase";
import { deletePost } from "../utils/posts";
import { useState } from "react";
import CommentSection from "./CommentSection";
import { doc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { notify, removeNotification } from "../utils/notifications";
import ProfileAvatar from "./ProfileAvatar";

function PostCard({ post }) {
 const percent = post.goal ? Math.round((post.raised / post.goal) * 100) : 0;
   const { user } = useAuth();
const liked = post.likedBy?.includes(user?.uid);

    async function handleLike() {
   if (!user) return;
const uid = user.uid;
    const notificationId = `like_${post.id}_${uid}`;

    await updateDoc(doc(db, "posts", post.id), {
      likedBy: liked ? arrayRemove(uid) : arrayUnion(uid),
    });

    if (liked) {
      await removeNotification(notificationId);
    } else {
   await notify({
  toUserId: post.authorId,
  type: "like",
  postId: post.id,
  id: notificationId,
});  
    }
  }
  const reposted = post.repostedBy?.includes(user?.uid);

 
async function handleRepost() {
  if (!user) return;

  const uid = user.uid;
  const notificationId = `repost_${post.id}_${uid}`;

  await updateDoc(doc(db, "posts", post.id), {
    repostedBy: reposted ? arrayRemove(uid) : arrayUnion(uid),
  });

  if (post.authorId !== uid) {
    if (reposted) {
      await removeNotification(notificationId);
    } else {
      await notify({
        toUserId: post.authorId,
        type: "repost",
        postId: post.id,
        id: notificationId,
      });
    }
  }
}

    const [copied, setCopied] = useState(false);

  async function handleShare() {
    const url = `${window.location.origin}/profile/${post.authorId}`;

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error(err);
    }
  }

 const [showComments, setShowComments] = useState(false);
const isMine = user && post.authorId === user.uid;

async function handleDelete() {
  if (!window.confirm("Delete this post?")) return;
  try {
    await deletePost(post.id);
  } catch (error) {
    console.error(error);
    alert("Couldn't delete the post. Try again.");
  }
}
  return (
       <article className="mt-5 rounded-3xl border border-[#C4DACE] bg-white p-6 dark:border-[#1B2840] dark:bg-[#0b1325]">
   <div className="flex items-center gap-3.5">
<ProfileAvatar userId={post.authorId} fallbackName={post.authorName} />


  <div className="min-w-0 flex-1">
    <b className="text-[#0b1325] dark:text-[#E9F1EC]">{post.authorName}</b>
    <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
      {post.createdAt?.toDate().toLocaleDateString()}
    </p>
  </div>

  {isMine && (
    <button
      type="button"
      onClick={handleDelete}
      className="shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-500/10"
    >
      Delete
    </button>
  )}
</div> 
{post.text && (
  <p className="mt-4 whitespace-pre-wrap break-words text-base leading-relaxed text-[#0b1325] dark:text-[#E9F1EC]">
    {post.text}
  </p>
)}

{post.imageUrls?.length > 0 && (
  <div
    className={`mt-4 grid max-w-md gap-2 ${
      post.imageUrls.length === 1 ? "grid-cols-1" : "grid-cols-2"
    }`}
  >
    {post.imageUrls.slice(0, 4).map((url, index) => (
      <img
        key={url}
        src={url}
        alt="Post attachment"
        className={`w-full rounded-2xl object-cover ${
          post.imageUrls.length === 1 ? "max-h-72" : "h-40"
        } ${post.imageUrls.length === 3 && index === 0 ? "col-span-2" : ""}`}
      />
    ))}
  </div>
)}

{post.charityName && (
      <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-[#C4DACE] p-3.5 dark:border-[#1B2840]">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f2b53a] font-bold text-[#0b1325]">
          {post.charityInitials}
        </div>

        <div className="flex-1">
          <b className="text-[#0b1325] dark:text-[#E9F1EC]">{post.charityName}</b>{" "}
          <span className="rounded-full bg-[#f2b53a] px-2.5 py-0.5 text-xs font-bold text-[#0b1325]">
            Verified
          </span>

          <div className="mb-1.5 mt-2.5 h-2 rounded-full bg-[#D3E5DC] dark:bg-[#16233B]">
            <div
              className="h-full rounded-full bg-[#f2b53a]"
              style={{ width: `${percent}%` }}
            />
          </div>

          <p className="text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
            KES {(post.raised || 0).toLocaleString()} of KES {(post.goal || 0).toLocaleString()}
          </p>
        </div>

        <button
          type="button"
          className="rounded-full bg-[#f2b53a] px-5 py-3 font-bold text-[#0b1325] hover:opacity-90"
        >
          Donate
        </button>
      </div>
      )}
<div className="mt-3 flex items-center gap-2 border-t border-[#C4DACE] pt-2 dark:border-[#1B2840]">
  <button
    type="button"
    onClick={handleLike}
    aria-label="Like"
    className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm transition hover:bg-red-500/10 ${
      liked ? "text-red-500" : "text-[#3E4B5C] dark:text-[#9FB5AB]"
    }`}
  >
    <svg viewBox="0 0 24 24" width="20" height="20" fill={liked ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
    {post.likedBy?.length || 0}
  </button>

  <button
    type="button"
    onClick={() => setShowComments(!showComments)}
    aria-label="Comment"
    className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-[#3E4B5C] transition hover:bg-[#f2b53a]/15 dark:text-[#9FB5AB]"
  >
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
    </svg>
    {post.comments || 0}
  </button>

  <button
    type="button"
    onClick={handleRepost}
    aria-label="Repost"
    className={`flex items-center gap-1.5 rounded-full px-3 py-2 text-sm transition hover:bg-green-500/10 ${
      reposted ? "text-green-600" : "text-[#3E4B5C] dark:text-[#9FB5AB]"
    }`}
  >
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v1a4 4 0 0 1-4 4H3" />
    </svg>
    {post.repostedBy?.length || 0}
  </button>

  <button
    type="button"
    onClick={handleShare}
    aria-label="Share"
    className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-[#3E4B5C] transition hover:bg-[#f2b53a]/15 dark:text-[#9FB5AB]"
  >
    {copied ? (
      "Link copied"
    ) : (
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 2v13" />
        <path d="m16 6-4-4-4 4" />
        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
      </svg>
    )}
  </button>
</div>
       {showComments && <CommentSection postId={post.id} postAuthorId={post.authorId} />}
    </article>
  );
}

export default PostCard;