import { useEffect, useRef, useState } from 'react';

export default function DraggableSticker({ sticker, resetKey, zIndex, onBringToFront }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  useEffect(() => {
    setOffset({ x: 0, y: 0 });
  }, [resetKey]);

  const handlePointerDown = (e) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    onBringToFront(sticker.id);
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: offset.x,
      origY: offset.y,
    };
    setDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!dragRef.current.active) return;
    setOffset({
      x: dragRef.current.origX + (e.clientX - dragRef.current.startX),
      y: dragRef.current.origY + (e.clientY - dragRef.current.startY),
    });
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setDragging(false);
  };

  return (
    <div
      className={`sticker-slot ${dragging ? 'is-dragging' : ''}`}
      data-id={sticker.id}
      style={{
        ...sticker.style,
        zIndex,
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${sticker.rotate}deg)`,
        animationDelay: sticker.delay,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      title="Drag me around"
    >
      <img
        src={sticker.src}
        alt={sticker.alt}
        draggable={false}
        className="sticker-img"
      />
    </div>
  );
}
