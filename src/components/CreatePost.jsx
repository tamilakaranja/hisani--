import ProfileAvatar from "./ProfileAvatar";

import { useEffect, useRef, useState } from "react";
import EmojiPicker from "emoji-picker-react";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useAuth } from "../context/AuthContext";

const MAX_CHARS = 500;
const MAX_IMAGES = 4;
const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

async function uploadToCloudinary(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    { method: "POST", body: formData }
  );

  const data = await res.json();
  if (!res.ok) {
    throw new Error(data?.error?.message || "Image upload failed");
  }
  return data.secure_url;
}
function PhotoIcon() {
  const { user } = useAuth();
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" />
      <circle cx="9" cy="10" r="1.8" />
      <path d="m21 16-5-5-9 9" />
    </svg>
  );
}

function SmileIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M8.5 14.5a4.5 4.5 0 0 0 7 0" />
      <path d="M9 9.5h.01M15 9.5h.01" />
    </svg>
  );
}

const toolButton =
  "flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#4d6b5c] transition hover:bg-[#f2b53a]/15 hover:text-[#b5800f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f2b53a] dark:text-[#8FB0A0] dark:hover:text-[#f2b53a]";

function CreatePost() {
  const [text, setText] = useState("");
  const [images, setImages] = useState([]);
  const [showEmoji, setShowEmoji] = useState(false);
  const [posting, setPosting] = useState(false);
  const textareaRef = useRef(null);
  const emojiRef = useRef(null);

  const user = auth.currentUser;
  const name = user?.displayName || user?.email?.split("@")[0] || "You";
  const initial = name.charAt(0).toUpperCase();
  const canPost = (text.trim() !== "" || images.length > 0) && !posting;

  // Auto-grow the textarea as the person types
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.max(el.scrollHeight, 96)}px`;
  }, [text]);

  // Close the emoji picker when clicking outside it
  useEffect(() => {
    if (!showEmoji) return;
    function onClick(e) {
      if (emojiRef.current && !emojiRef.current.contains(e.target)) {
        setShowEmoji(false);
      }
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, [showEmoji]);

 function handleImageChange(e) {
  const files = Array.from(e.target.files);
  const space = MAX_IMAGES - images.length;

  if (files.length > space) {
    alert(`You can add up to ${MAX_IMAGES} images.`);
  }

  setImages((prev) => [
    ...prev,
    ...files.slice(0, space).map((file) => ({ file, preview: URL.createObjectURL(file) })),
  ]);
  e.target.value = "";
}

  function removeImage(index) {
    URL.revokeObjectURL(images[index].preview);
    setImages((prev) => prev.filter((_, i) => i !== index));
  }

  function handleEmojiClick(emojiData) {
    setText((prev) => (prev + emojiData.emoji).slice(0, MAX_CHARS));
    textareaRef.current?.focus();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!canPost || !auth.currentUser) return;

    setPosting(true);
    try {
      const u = auth.currentUser;
      // 1. Upload each image to Cloudinary, collect the URLs
      const imageUrls = await Promise.all(
        images.map(({ file }) => uploadToCloudinary(file))
      );

      // 2. Save the post with the image URLs
      await addDoc(collection(db, "posts"), {
        text: text.trim(),
        imageUrls,
        authorId: u.uid,
        authorName: u.displayName || u.email.split("@")[0],
        likes: 0,
        comments: 0,
        createdAt: serverTimestamp(),
      });

      images.forEach((img) => URL.revokeObjectURL(img.preview));
      setText("");
      setImages([]);
      setShowEmoji(false);
    } catch (err) {
      console.error("Failed to post:", err);
      alert("Couldn't post. Check the console for details.");
    } finally {
      setPosting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-5 rounded-3xl border border-[#C4DACE] bg-white p-4 sm:p-5 dark:border-[#1B2840] dark:bg-[#0b1325]"
    >
      {/* Writing area */}
      <div className="flex gap-3">
      <ProfileAvatar userId={user?.uid} fallbackName={name} />

        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, MAX_CHARS))}
          placeholder="What's on your mind? Share your story..."
          rows={3}
          aria-label="Write a post"
          className="min-w-0 flex-1 resize-none bg-transparent pt-2 text-base leading-relaxed text-[#0b1325] placeholder-gray-500 focus:outline-none dark:text-[#E9F1EC]"
        />
      </div>

      {/* Image previews */}
      {images.length > 0 && (
        <div className="mt-3 grid grid-cols-2 gap-2 pl-14 sm:grid-cols-3">
          {images.map((image, index) => (
            <div key={image.preview} className="group relative aspect-square overflow-hidden rounded-2xl">
              <img src={image.preview} alt="Selected upload" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => removeImage(index)}
                aria-label="Remove image"
                className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white transition hover:bg-black"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Footer: tools on the left, count + Post on the right */}
      <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#C4DACE] pt-3 dark:border-[#1B2840]">
        <div className="relative flex items-center gap-1" ref={emojiRef}>
          <label className={toolButton} title="Add photos">
            <PhotoIcon />
            <span className="sr-only">Add photos</span>
            <input
              type="file"
              accept="image/*"
              multiple
             disabled={images.length >= MAX_IMAGES} 
              onChange={handleImageChange}
              className="hidden"
            />
          </label>

          <button
            type="button"
            onClick={() => setShowEmoji((v) => !v)}
            className={toolButton}
            title="Add emoji"
            aria-expanded={showEmoji}
          >
            <SmileIcon />
            <span className="sr-only">Add emoji</span>
          </button>

          {showEmoji && (
            <div className="absolute left-0 top-12 z-20 shadow-xl">
              <EmojiPicker onEmojiClick={handleEmojiClick} width={300} height={380} />
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          {text.length > MAX_CHARS * 0.8 && (
            <span
              className={`text-sm tabular-nums ${
                text.length >= MAX_CHARS ? "text-red-500" : "text-gray-500"
              }`}
            >
              {MAX_CHARS - text.length}
            </span>
          )}

          <button
            type="submit"
            disabled={!canPost}
            className="rounded-full bg-[#f2b53a] px-6 py-2.5 font-bold text-[#0b1325] transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f2b53a] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:brightness-100"
          >
            {posting ? "Posting..." : "Post"}
          </button>
        </div>
      </div>
    </form>
  );
}

export default CreatePost;