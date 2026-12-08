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
  <div className="mt-3 rounded-2xl border-2 border-[#C4DACE] p-3 dark:border-[#2A3A55]">
    <div className="relative h-[300px] overflow-hidden rounded-xl bg-black">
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

    <div className="mt-3 flex items-center gap-3">
      <label htmlFor="zoom" className="font-bold">Zoom</label>
      <input id="zoom" type="range" min="1" max="3" step="0.1" value={zoom} onChange={(e) => setZoom(Number(e.target.value))} className="flex-1 accent-[#f2b53a]" />
    </div>

    <div className="mt-3 flex justify-end gap-2">
      <button type="button" onClick={onCancel} className="rounded-full border border-[#8FB0A0] px-5 py-2 font-bold hover:bg-[#D3E5DC] hover:text-[#0b1325]">
        Cancel
      </button>
      <button type="button" onClick={saveCrop} disabled={!area} className="rounded-full bg-[#f2b53a] px-5 py-2 font-bold text-[#0b1325] hover:bg-[#F7D98F] disabled:opacity-50">
        Done
      </button>
    </div>
  </div>
);
}

export default ImageCropper;