import { useState } from "react";
import Cropper from "react-easy-crop";
import "react-easy-crop/react-easy-crop.css";

function ImageCropper({ image, onDone, onCancel }) {
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState(null);

 
  async function saveCrop() {
    const img = new Image();
    img.src = image;
    await img.decode();

    const canvas = document.createElement("canvas");
    canvas.width = area.width;
    canvas.height = area.height;
    canvas.getContext("2d").drawImage(img, area.x, area.y, area.width, area.height, 0, 0, area.width, area.height);

    canvas.toBlob((blob) => onDone(URL.createObjectURL(blob)), "image/jpeg", 0.9);
  }

  return (
    <div>

      <div style={{ position: "relative", height: 300 }}>
        <Cropper
          image={image}
          crop={crop}
          zoom={zoom}
          aspect={4 / 3}
          onCropChange={setCrop}
          onZoomChange={setZoom}
          onCropComplete={(_, pixels) => setArea(pixels)}
        />
      </div>

      <label htmlFor="zoom">Zoom</label>
      <input id="zoom" type="range" min="1" max="3" step="0.1" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} />

      <button type="button" onClick={onCancel}>Cancel</button>
      <button type="button" onClick={saveCrop} disabled={!area}>Done</button>
    </div>
  );
}

export default ImageCropper;