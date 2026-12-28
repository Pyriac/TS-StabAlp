import { useEffect, useRef, useState } from "react";
import type { ResponsiveImage } from "../types/images";

type CarouselProps = {
  images: ResponsiveImage[];
  alts: string[];
};

/**
 * Carrousel avec agrandissement au clic. Le défilement est piloté par l'animation CSS
 * de la barre de progression (progress.css) : elle se met en pause au survol, au focus
 * et popup ouverte, et ne démarre pas si l'utilisateur a réduit les animations.
 */
export default function Carousel({ images, alts }: CarouselProps) {
  const [index, setIndex] = useState(0);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = images.length;
  const hasSeveral = count > 1;

  const previous = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") setIndex((i) => (i - 1 + count) % count);
      if (event.key === "ArrowRight") setIndex((i) => (i + 1) % count);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [count]);

  useEffect(() => {
    if (isPopupOpen) dialogRef.current?.showModal();
  }, [isPopupOpen]);

  const closePopup = () => dialogRef.current?.close();
  const image = images[index];
  const alt = alts[index];

  return (
    <div className={`presta-div-image ${isPopupOpen ? "carousel-paused" : ""}`}>
      {hasSeveral && (
        <button type="button" onClick={previous} className="nav-arrow left" aria-label="Photo précédente" />
      )}
      <button
        type="button"
        className="presta-zoom"
        onClick={() => setIsPopupOpen(true)}
        aria-label={`Agrandir la photo : ${alt}`}
      >
        <img
          sizes="(min-width: 980px) 36vw, 300px"
          srcSet={image.srcSet}
          src={image.src}
          width={image.width}
          height={image.height}
          alt={alt}
          className="presta-image"
          fetchPriority="high"
        />
      </button>
      {hasSeveral && (
        <>
          <button type="button" onClick={next} className="nav-arrow right" aria-label="Photo suivante" />
          <div className="progress-wrapper" aria-hidden="true">
            {images.map(({ src }, i) => (
              <div key={src} className="progress-segment">
                {i === index && <div className="progress-fill" onAnimationEnd={next} />}
              </div>
            ))}
          </div>
        </>
      )}

      {isPopupOpen && (
        <dialog
          ref={dialogRef}
          className="popup-overlay"
          aria-label="Photo agrandie"
          onClose={() => setIsPopupOpen(false)}
          onClick={closePopup}
        >
          <div className="popup-content" onClick={(event) => event.stopPropagation()}>
            {hasSeveral && (
              <button type="button" onClick={previous} className="nav-arrow arrow-popup left popLeft" aria-label="Photo précédente" />
            )}
            <img src={image.src} alt={alt} className="popup-image fade-image" />
            {hasSeveral && (
              <button type="button" onClick={next} className="nav-arrow arrow-popup right popRight" aria-label="Photo suivante" />
            )}
            <button type="button" onClick={closePopup} className="close-btn" aria-label="Fermer">
              ✕
            </button>
          </div>
        </dialog>
      )}
    </div>
  );
}
