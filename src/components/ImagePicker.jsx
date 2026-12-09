import { useEffect, useRef, useState } from "react";
import ImageCropper from "./ImageCropper";



function ImagePicker({ onImageChange }) {
  const [preview, setPreview] = useState("");
  const [isCropping, setIsCropping] = useState(false);
  const inputRef = useRef(null);


  useEffect(() => {
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function handleChange(event) {
    const file = event.target.files[0];
    setPreview(file ? URL.createObjectURL(file) : "");
    onImageChange(file || null);
  }

  function removeImage() {
    inputRef.current.value = "";
    setPreview("");
    onImageChange(null);
  }

  async function handleCropDone(croppedImage) {
    setPreview(croppedImage);
    setIsCropping(false);
    const blob = await (await fetch(croppedImage)).blob();
    onImageChange(blob);
  }

  return (
    <div className="mb-4">
      <input
        ref={inputRef}
        id="image"
        name="image"
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="peer sr-only"
      />
      <label
        htmlFor="image"
        className="flex cursor-pointer flex-col items-center gap-2 rounded-2xl border-2 border-dashed border-[#8FB0A0] bg-[#F7FBF9] p-6 text-center font-bold transition hover:border-[#f2b53a] peer-focus-visible:ring-4 peer-focus-visible:ring-[#A9CDBE] dark:border-[#2A3A55] dark:bg-black"
      >
        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 8a2 2 0 0 1 2-2h2l2-3h6l2 3h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <circle cx="12" cy="13" r="4" />
        </svg>
        <span>{preview ? "Change photo" : "Add a photo"}</span>
      </label>

      {preview && (
        <div className="relative mt-3">
          <img src={preview} alt="Preview of your campaign" className="h-64 w-full rounded-2xl object-cover" />
          <button
            type="button"
            onClick={removeImage}
            className="absolute right-3 top-3 rounded-full bg-black/70 px-4 py-2 text-sm font-bold text-white hover:bg-black"
          >
            Remove photo
          </button>
        </div>
      )}

      {preview && !isCropping && (
        <button
          type="button"
          onClick={() => setIsCropping(true)}
          className="mt-3 w-full rounded-full border-2 border-[#8FB0A0] px-5 py-2 font-bold hover:bg-[#D3E5DC] hover:text-[#0b1325]"
        >
          ✂️ Crop photo
        </button>
      )}

      {preview && isCropping && (
        <ImageCropper
          image={preview}
          onCancel={() => setIsCropping(false)}
          onDone={handleCropDone}
        />
      )}
    </div>
  );
}

export default ImagePicker;