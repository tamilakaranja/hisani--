import { useState, useEffect } from "react";
import { notify } from "../utils/notifications";
import { addComment, subscribeToComments } from "../utils/comments";

function CommentSection({ postId, postAuthorId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    return subscribeToComments(postId, setComments);
  }, [postId]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() === "") return;
    try {
    await addComment(postId, text.trim());

if (postAuthorId) {
  await notify({
    toUserId: postAuthorId,
    type: "comment",
    postId,
    text: text.trim().slice(0, 80),
  });
}  
      setText("");
    } catch (err) {
      console.error("Comment failed:", err);
      alert("Couldn't post your comment. Check the console for details.");
    }
  }

    return (
    <div className="mt-3 border-t border-[#E3EEE8] pt-4 dark:border-[#1B2840]">
      {comments.length === 0 && (
        <p className="pb-3 text-sm text-[#3E4B5C] dark:text-[#9FB5AB]">
          No comments yet. Be the first to reply.
        </p>
      )}

      <div className="flex flex-col gap-3">
        {comments.map((c) => (
          <div key={c.id} className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#a9cdbe] text-sm font-bold text-[#0b1325]">
              {c.authorName?.slice(0, 2).toUpperCase()}
            </div>
            <div className="min-w-0 rounded-2xl bg-[#EEF5F1] px-4 py-2.5 dark:bg-[#16233B]">
              <b className="text-sm text-[#0b1325] dark:text-[#E9F1EC]">{c.authorName}</b>
              <p className="break-words text-[#0b1325] dark:text-[#E9F1EC]">{c.text}</p>
            </div>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-4 flex items-center gap-3">
        <input
          type="text"
          placeholder="Write a comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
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
  );
}

export default CommentSection;