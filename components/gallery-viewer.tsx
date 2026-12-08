"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

type Photo = { id: string; title: string; category: string; src: string };
const categoryOrder = ["Dzongs", "Culture", "Monasteries", "Festivals", "Adventure", "People"];
export function GalleryViewer({ photos }: { photos: Photo[] }) {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState<number | null>(null);
  const categories = ["All", ...categoryOrder.filter((item) => photos.some((photo) => photo.category === item))];
  const visible = photos.map((photo, index) => ({ photo, index })).filter(({ photo }) => category === "All" || photo.category === category);
  const close = () => setActive(null);
  const move = (direction: number) => {
    if (active === null || visible.length < 2) return;
    const list = visible.map((item) => item.index);
    const current = list.indexOf(active);
    setActive(list[(current + direction + list.length) % list.length]);
  };

  useEffect(() => {
    if (active === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [active, category]);

  return <>
    <div className="gallery-filters" role="group" aria-label="Filter gallery photographs by category">
      {categories.map((item) => <button key={item} type="button" className={category === item ? "active" : ""} aria-pressed={category === item} onClick={() => { setCategory(item); setActive(null); }}>{item}</button>)}
    </div>
    <p className="gallery-result-count" aria-live="polite">Showing {visible.length} {visible.length === 1 ? "photograph" : "photographs"}{category !== "All" ? ` in ${category}` : ""}</p>
    <div className="gallery-grid">{visible.map(({ photo, index }) => <button className="gallery-tile" key={photo.id} type="button" onClick={() => setActive(index)} aria-label={`Open ${photo.title}`}><Image src={photo.src} alt={photo.title} fill sizes="(max-width: 700px) 50vw, (max-width: 1000px) 33vw, 25vw"/><span>{photo.title}</span></button>)}</div>
    {active !== null && photos[active] && <div className="gallery-modal" role="dialog" aria-modal="true" aria-label={photos[active].title} onClick={close}><button className="gallery-close" type="button" aria-label="Close image" onClick={close}>&times;</button><button className="gallery-prev" type="button" aria-label="Previous image" onClick={(event) => { event.stopPropagation(); move(-1); }}>&lsaquo;</button><figure onClick={(event) => event.stopPropagation()}><Image src={photos[active].src} alt={photos[active].title} fill sizes="100vw" priority/><figcaption>{photos[active].title} &middot; {photos[active].category}</figcaption></figure><button className="gallery-next" type="button" aria-label="Next image" onClick={(event) => { event.stopPropagation(); move(1); }}>&rsaquo;</button></div>}
  </>;
}