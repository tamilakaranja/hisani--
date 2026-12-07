import { useState } from "react";
import EmojiPicker from "emoji-picker-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";

function CreatePost() {
  const [text, setText] = useState("");
    const [images, setImages] = useState([]);
  const [showEmoji, setShowEmoji] = useState(false);

  function handleImageChange(e) {
    const files = Array.from(e.target.files);

    setImages((prev) => [
      ...prev,
      ...files.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
      })),
    ]);

    e.target.value = "";
  }

  function removeImage(index) {
    URL.revokeObjectURL(images[index].preview);
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  function handleEmojiClick(emojiData) {
    setText((prev) => prev + emojiData.emoji);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (text.trim() === "" || !auth.currentUser) return;

    const user = auth.currentUser;

    await addDoc(collection(db, "posts"), {
      text: text.trim(),
      authorId: user.uid,
      authorName: user.displayName || user.email.split("@")[0],
      likes: 0,
      comments: 0,
      createdAt: serverTimestamp(),
    });

    setText("");
  }

 return (
  <form
    onSubmit={handleSubmit}
    className="mt-5 flex items-center gap-3 rounded-3xl border border-[#C4DACE] bg-white p-4 dark:border-[#1B2840] dark:bg-[#0b1325]"
  >
  <textarea
  placeholder="What's on your mind? Share your story..."
  value={text}
  onChange={(e) => setText(e.target.value)}
  rows="4"
  className="min-w-0 flex-1 rounded-2xl border border-[#8FB0A0] bg-white px-5 py-3 text-[#0b1325] placeholder-gray-500 focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black dark:text-[#E9F1EC]"
/>
{images.map((image, index) => (
  <div key={index} className="relative inline-block m-2">
    <img
      src={image.preview}
      alt="Preview"
      className="h-32 w-32 rounded-xl object-cover"
    />

    <button
      type="button"
      onClick={() => removeImage(index)}
      className="absolute right-1 top-1 rounded-full bg-black text-white px-2"
    >
      ×
    </button>
  </div>
))}
    <button
      type="submit"
      className="rounded-full bg-[#f2b53a] px-6 py-3 font-bold text-[#0b1325] hover:brightness-95"
    >
      Post
    </button>
  </form>
);
}

export default CreatePost;