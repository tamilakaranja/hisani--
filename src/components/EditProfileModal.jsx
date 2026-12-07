import { useState } from "react";
import { doc, setDoc } from "firebase/firestore";
import { updateProfile } from "firebase/auth";
import { auth, db } from "../firebase";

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
    <div>
      <form onSubmit={handleSubmit}>
        <h2>Edit profile</h2>

        <label htmlFor="edit-name">Full name</label>
        <input id="edit-name" type="text" value={name} onChange={(e) => setName(e.target.value)} />

        <label htmlFor="edit-location">Location</label>
        <input id="edit-location" type="text" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="e.g. Nairobi" />

        <label htmlFor="edit-bio">Bio</label>
        <textarea id="edit-bio" value={bio} onChange={(e) => setBio(e.target.value.slice(0, 160))} rows={3} placeholder="Tell people your story" />
        <span>{bio.length}/160</span>

        {error && <p>{error}</p>}

        <button type="button" onClick={onClose}>Cancel</button>
        <button type="submit" disabled={saving}>{saving ? "Saving..." : "Save"}</button>
      </form>
    </div>
  );
}

export default EditProfileModal;