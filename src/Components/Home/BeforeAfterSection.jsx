import React, { useRef, useState, useEffect } from "react";

const BeforeAfterSlider = ({ beforeImage, afterImage, title, description }) => {
  const containerRef = useRef(null);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);

  const startDrag = () => setIsDragging(true);
  const stopDrag = () => setIsDragging(false);

  const onDrag = (e) => {
    if (!isDragging) return;
    const container = containerRef.current;
    if (!container) return;

    let clientX;
    if (e.type.startsWith("touch")) {
      clientX = e.touches[0].clientX;
    } else {
      clientX = e.clientX;
    }

    const rect = container.getBoundingClientRect();
    let pos = ((clientX - rect.left) / rect.width) * 100;
    if (pos < 0) pos = 0;
    if (pos > 100) pos = 100;
    setSliderPos(pos);
  };

  useEffect(() => {
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("touchend", stopDrag);
    window.addEventListener("mousemove", onDrag);
    window.addEventListener("touchmove", onDrag);

    return () => {
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("touchend", stopDrag);
      window.removeEventListener("mousemove", onDrag);
      window.removeEventListener("touchmove", onDrag);
    };
  });

  return (
    <article className="bg-white rounded-xl shadow-lg overflow-hidden relative select-none">
      <div
        ref={containerRef}
        className="relative cursor-ew-resize touch-none"
        style={{ touchAction: "none" }}
        onMouseDown={startDrag}
        onTouchStart={startDrag}
        role="slider"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={sliderPos}
        aria-label={`Before and After slider for ${title}`}
      >
        {/* After Image */}
        <img
          src={afterImage}
          alt={`After treatment - ${title}`}
          className="w-full h-64 object-cover rounded-t-xl"
          loading="lazy"
          draggable={false}
        />

        {/* Before Image Overlay */}
        <div
          className="absolute top-0 left-0 h-64 overflow-hidden rounded-t-xl"
          style={{ width: `${sliderPos}%` }}
        >
          <img
            src={beforeImage}
            alt={`Before treatment - ${title}`}
            className="w-full h-64 object-cover"
            loading="lazy"
            draggable={false}
          />
        </div>

        {/* Slider Handle */}
        <div
          className="absolute top-0 bottom-0 w-2 bg-green-700 rounded-full shadow-lg"
          style={{ left: `${sliderPos}%`, transform: "translateX(-50%)" }}
        >
          <div className="w-8 h-8 bg-green-900 rounded-full border-4 border-white shadow-md absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        </div>

        {/* Labels Outside */}
        <div className="absolute top-3 left-3 flex items-center space-x-2">
          <div className="w-3 h-3 bg-green-900 rounded-full"></div>
          <span className="text-green-900 font-semibold text-sm select-none">Before</span>
        </div>

        <div className="absolute top-3 right-3 flex items-center space-x-2">
          <span className="text-green-900 font-semibold text-sm select-none">After</span>
          <div className="w-3 h-3 bg-green-900 rounded-full"></div>
        </div>
      </div>

      {/* Text Content */}
      <div className="p-5">
        <h3 className="text-xl font-bold text-green-900 mb-2">{title}</h3>
        <p className="text-gray-700 leading-relaxed text-sm">{description}</p>
      </div>
    </article>
  );
};

export default BeforeAfterSlider;
