import { useEffect, useRef, useState } from "react";

function ImagePicker() {
  const [preview, setPreview] = useState("");
  const inputRef = useRef(null);

  // frees the old preview from memory
  useEffect(() => {
    return () => URL.revokeObjectURL(preview);
  }, [preview]);

  function handleChange(event) {
    const file = event.target.files[0];
    setPreview(file ? URL.createObjectURL(file) : "");
  }

  function removeImage() {
    inputRef.current.value = "";
    setPreview("");
  }

  return (
    <div>
      <label htmlFor="image">Add a photo 📸</label>
      <input
        ref={inputRef}
        id="image"
        name="image"
        type="file"
        accept="image/*"
        onChange={handleChange}
      />

      {preview && (
        <div>
          <img src={preview} alt="Preview of your campaign" />
          <button type="button" onClick={removeImage}>Remove photo</button>
        </div>
      )}
    </div>
  );
}

export default ImagePicker;