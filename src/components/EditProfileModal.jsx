import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { auth, db } from "../firebase";

const inputClass =
  "w-full rounded-lg border border-[#8FB0A0] bg-white px-4 py-3 text-[#0b1325] placeholder-gray-500 focus:border-[#f2b53a] focus:outline-none dark:border-[#2A3A55] dark:bg-black dark:text-[#E9F1EC]";

function EditProfileModal({ profile, onClose }) {
  const [name, setName] = useState(profile.name || "");
  const [bio, setBio] = useState(profile.bio || "");
  const [location, setLocation] = useState(profile.location || "");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Name can't be empty");
      return;
    }

    setSaving(true);
    setError("");
    try {
      const u = auth.currentUser;
      await updateProfile(u, { displayName: name.trim() });
      await setDoc(
        doc(db, "users", u.uid),
        { name: name.trim(), bio: bio.trim(), location: location.trim() },
        { merge: true }
      );
      onClose();
    } catch (err) {
      console.error(err);
      setError("Couldn't save. Please try again.");
    }
    setSaving(false);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-4 rounded-3xl border border-[#C4DACE] bg-white p-6 text-[#0b1325] dark:border-[#1B2840] dark:bg-[#0b1325] dark:text-[#E9F1EC]"
      >
        <h2 className="font-serif text-2xl font-bold">Edit profile</h2>

        <div>
          <label htmlFor="edit-name" className="mb-1 block text-sm">Full name</label>
          <input id="edit-name" type="text" value={name} onChange={(e) => setName(e.target.value)} className={inputClass} />
        </div>

        <div>
          <label htmlFor="edit-location" className="mb-1 block text-sm">Location</label>
          <input id="edit-location" type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Nairobi" className={inputClass} />
        </div>

        <div>
          <label htmlFor="edit-bio" className="mb-1 block text-sm">Bio</label>
          <textarea id="edit-bio" value={bio} onChange={(e) => setBio(e.target.value.slice(0, 160))} rows={3} placeholder="Tell people your story" className={`${inputClass} resize-none`} />
          <span className="text-xs text-[#3E4B5C] dark:text-[#9FB5AB]">{bio.length}/160</span>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <div className="flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-[#8FB0A0] px-5 py-2.5 text-sm font-bold hover:bg-[#D3E5DC] dark:border-[#2A3A55] dark:hover:bg-[#16233B]"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="rounded-full bg-[#f2b53a] px-6 py-2.5 text-sm font-bold text-[#0b1325] hover:brightness-95 disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditProfileModal;