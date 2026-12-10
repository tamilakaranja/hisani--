import { useState } from "react";
import { arrayUnion, doc, updateDoc } from "firebase/firestore";
import { db } from "../firebase";
import { uploadToCloudinary } from "../utils/cloudinary";

function ReplyBox({ campaignId }) {
  const [status, setStatus] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const files = formData.getAll("photos").filter((file) => file.size > 0);

    setStatus("Sending...");
    try {
      const urls = await Promise.all(files.map((file) => uploadToCloudinary(file)));
      await updateDoc(doc(db, "campaignRequests", campaignId), {
        reply: formData.get("reply"),
        ...(urls.length > 0 && { photos: arrayUnion(...urls) }),
      });
      form.reset();
      setStatus("Sent!");
    } catch (error) {
      console.error(error);
      setStatus("Couldn't send. Try again.");
    }
  }

    return (
    <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-2">
      <label htmlFor={`reply-${campaignId}`} className="font-bold">Your reply</label>
      <textarea id={`reply-${campaignId}`} name="reply" rows="3" required className="w-full rounded-2xl border-2 border-white bg-white px-4 py-3 text-[#0b1325] focus:border-[#0b1325] focus:outline-none" />

      <label htmlFor={`files-${campaignId}`} className="font-bold">Add photos (optional)</label>
      <input id={`files-${campaignId}`} name="photos" type="file" accept="image/*" multiple className="w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-[#A9CDBE] file:px-4 file:py-2 file:font-bold file:text-[#0b1325]" />

      <button type="submit" disabled={status === "Sending..."} className="self-start rounded-full bg-[#0b1325] px-6 py-2 font-extrabold text-white transition hover:opacity-80 disabled:opacity-50">Send</button>
      <p className="font-semibold">{status}</p>
    </form>
  );
}

export default ReplyBox;