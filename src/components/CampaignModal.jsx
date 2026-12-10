import ImagePicker from "./ImagePicker";
import { writeBatch, updateDoc, doc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../context/AuthContext";
import { uploadToCloudinary } from "../utils/cloudinary";
import { useEffect, useRef, useState } from "react";
import VerificationFields from "./VerificationFields";
const categories = [
  { name: "Education" },
  { name: "Water" },
  { name: "Health" },
  { name: "Environment" },
  { name: "Food" },
  { name: "Other" },
];

const field = "mb-4 w-full rounded-2xl border-2 border-[#C4DACE] bg-[#F7FBF9] px-4 py-3 font-normal focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black";


const toDataURL = (file) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
async function shrink(file) {
  const img = await createImageBitmap(file);
  const scale = Math.min(1, 1200 / Math.max(img.width, img.height));
  const canvas = document.createElement("canvas");
  canvas.width = img.width * scale;
  canvas.height = img.height * scale;
  canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
  return new Promise((resolve) =>
    canvas.toBlob((blob) => resolve(new File([blob], "photo.jpg", { type: "image/jpeg" })), "image/jpeg", 0.8)
  );
}

function CampaignModal({ onClose, campaign }) {
  const isEditing = Boolean(campaign);
  const isKnownCategory = categories.some((c) => c.name === campaign?.category);

  const [category, setCategory] = useState(
    !campaign ? "" : isKnownCategory ? campaign.category : "Other"
  );
  const [saving, setSaving] = useState(false);
  const [image, setImage] = useState(null);
  const dialogRef = useRef(null);
  const { user } = useAuth();

  useEffect(() => {
    if (!dialogRef.current.open) dialogRef.current.showModal();
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.target);

    const finalCategory =
      formData.get("category") === "Other"
        ? formData.get("otherCategory")
        : formData.get("category");

    const proof = formData.get("proof");
    if (!isEditing && proof.size > 700 * 1024) {
      alert("Your proof file must be under 700KB.");
      return;
    }

    const photos = formData.getAll("photos");
    if (!isEditing && photos.length < 2) {
      alert("Please choose at least 2 photos.");
      return;
    }

    setSaving(true);
    try {
      const imageURL = image
        ? await uploadToCloudinary(await shrink(image))
        : campaign?.imageURL || "";

      const data = {
        title: formData.get("title"),
        category: finalCategory,
        goal: Number(formData.get("goal")),
        story: formData.get("story"),
        imageURL,
      };

      if (isEditing) {
        await updateDoc(doc(db, "campaigns", campaign.id), data);
      } else {
        const campaignRef = doc(collection(db, "campaigns"));
        const batch = writeBatch(db);

        // public campaign
        batch.set(campaignRef, {
          ...data,
          raised: 0,
          status: "pending",
          authorId: user.uid,
          authorName: user.displayName,
          createdAt: serverTimestamp(),
        });

        // private details for the admin
        batch.set(doc(db, "campaignRequests", campaignRef.id), {
          authorId: user.uid,
          fullName: formData.get("fullName"),
          phone: formData.get("phone"),
          reason: formData.get("reason"),
          social: formData.get("social"),
          proof: await toDataURL(proof),
          photos: await Promise.all(
            photos.map(async (photo) => uploadToCloudinary(await shrink(photo)))
          ),
        });

        await batch.commit();
      }
      onClose();
    } catch (error) {
      console.error(error);
      alert("Couldn't save the campaign. Try again.");
    }
    setSaving(false);
  }

  return (
    <dialog ref={dialogRef} onClose={onClose} aria-labelledby="modal-title" className="m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-xl overflow-y-auto rounded-3xl bg-white text-[#0b1325] shadow-2xl backdrop:bg-black/70 backdrop:backdrop-blur-sm dark:bg-[#0b1325] dark:text-[#E9F1EC]">
      <header className="flex items-center justify-between gap-4 bg-gradient-to-r from-[#f2b53a] via-[#F7D98F] to-[#A9CDBE] px-6 py-5 text-[#0b1325]">
        <h2 id="modal-title" className="text-2xl font-extrabold">
          {isEditing ? "Edit your campaign" : "Start something good!"}
        </h2>
        <button type="button" onClick={onClose} aria-label="Close" className="h-10 w-10 shrink-0 rounded-full bg-white/70 font-bold hover:bg-white">✕</button>
      </header>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2 p-6">
        <ImagePicker onImageChange={setImage} initialImage={campaign?.imageURL} />

        <label htmlFor="title" className="font-bold">Give it a catchy title</label>
        <input id="title" name="title" type="text" defaultValue={campaign?.title} placeholder="e.g. Books for Kibera" required className={field} />

        <fieldset className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
          <legend className="mb-2 font-bold">Pick a category</legend>
          {categories.map((item) => (
            <label key={item.name} className="flex cursor-pointer flex-col items-center gap-1 rounded-2xl border-2 border-[#C4DACE] p-3 font-semibold transition hover:shadow-md has-[:checked]:border-[#f2b53a] has-[:checked]:bg-[#F7D98F] has-[:checked]:text-[#0b1325] has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-[#A9CDBE] dark:border-[#2A3A55]">
              <input type="radio" name="category" value={item.name} checked={category === item.name} onChange={() => setCategory(item.name)} required className="sr-only" />
              <span>{item.name}</span>
            </label>
          ))}
        </fieldset>

        {category === "Other" && (
          <>
            <label htmlFor="otherCategory" className="font-bold">Tell us your category</label>
            <input id="otherCategory" name="otherCategory" type="text" defaultValue={isKnownCategory ? "" : campaign?.category} required className={field} />
          </>
        )}

        <label htmlFor="goal" className="font-bold">Your goal (KES)</label>
        <input id="goal" name="goal" type="number" min="1" defaultValue={campaign?.goal} placeholder="50000" required className={field} />

        <label htmlFor="story" className="font-bold">Your story</label>
        <textarea id="story" name="story" rows="4" defaultValue={campaign?.story} placeholder="Who will this help, and how?" required className={field} />
{!isEditing && <VerificationFields />}
        <button type="submit" disabled={saving} className="rounded-full bg-[#f2b53a] px-6 py-4 text-lg font-extrabold text-[#0b1325] transition hover:bg-[#F7D98F] disabled:opacity-50">
          {saving ? "Saving..." : isEditing ? "Save changes" : "Launch campaign"}
        </button>
      </form>
    </dialog>
  );
}

export default CampaignModal;