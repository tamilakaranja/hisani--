import { useState, useEffect } from "react";
import { addComment, subscribeToComments } from "../utils/comments";

function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    return subscribeToComments(postId, setComments);
  }, [postId]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() === "") return;
    await addComment(postId, text.trim());
    setText("");
  }

  return (
    <div>
      {comments.length === 0 && <p>No comments yet.</p>}

      {comments.map((c) => (
        <div key={c.id}>
          <b>{c.authorName}</b>
          <p>{c.text}</p>
        </div>
      ))}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Write a comment"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default CommentSection;