import { type KeyboardEvent, useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import type { Photo } from "../types/content";

type GalleryProps = {
  photos: Photo[];
  /** Plans et formulaires : affichés en entier sur fond blanc */
  isDocument?: boolean;
};

const showPhoto = (rail: HTMLElement | null, i: number, behavior: ScrollBehavior = "auto") =>
  rail?.scrollTo({ left: i * rail.clientWidth, behavior });

/**
 * Photos à balayer, avec plein écran. Le plein écran est une étape de l'historique :
 * le bouton retour du téléphone le ferme au lieu de quitter la page.
 */
export default function Gallery({ photos, isDocument = false }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const railRef = useRef<HTMLDivElement>(null);
  const fullRailRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const isFullScreen = useLocation().state?.fullScreen === true;
  const last = photos.length - 1;

  const updateIndex = (i: number) => {
    indexRef.current = i;
    setIndex(i);
  };
  const handleScroll = ({ scrollLeft, clientWidth }: HTMLElement) => {
    if (clientWidth) updateIndex(Math.round(scrollLeft / clientWidth));
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isFullScreen || !dialog) return;
    const rail = railRef.current;
    dialog.showModal();
    showPhoto(fullRailRef.current, indexRef.current, "instant");
    return () => {
      dialog.close();
      showPhoto(rail, indexRef.current, "instant");
    };
  }, [isFullScreen]);

  const open = (i: number) => {
    updateIndex(i);
    navigate(".", { state: { fullScreen: true }, preventScrollReset: true });
  };
  const close = () => navigate(-1);

  const move = (step: number) =>
    showPhoto(isFullScreen ? fullRailRef.current : railRef.current, index + step);
  const handleKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
    if (!step) return;
    event.preventDefault();
    move(step);
  };

  const arrows = last > 0 && (
    <>
      <button
        type="button"
        className="fleche g"
        disabled={index === 0}
        onClick={() => move(-1)}
        aria-label="Photo précédente"
      />
      <button
        type="button"
        className="fleche d"
        disabled={index === last}
        onClick={() => move(1)}
        aria-label="Photo suivante"
      />
    </>
  );
  const { legende } = photos[index];

  return (
    <div className={isDocument ? "photos-bloc document" : "photos-bloc"}>
      <div className="galerie" onKeyDown={handleKeyDown}>
        <div className="photos" ref={railRef} onScroll={(event) => handleScroll(event.currentTarget)}>
          {photos.map((photo, i) => (
            <button
              key={photo.image.src}
              type="button"
              onClick={() => open(i)}
              aria-label={`Agrandir la photo : ${photo.legende}`}
            >
              <img
                sizes="(min-width: 980px) 600px, 100vw"
                srcSet={photo.image.srcSet}
                src={photo.image.src}
                width={photo.image.width}
                height={photo.image.height}
                loading={i ? "lazy" : "eager"}
                fetchPriority={i ? undefined : "high"}
                alt={photo.legende}
              />
            </button>
          ))}
        </div>
        {last > 0 && (
          <span className="compteur" aria-hidden="true">
            {index + 1} / {photos.length}
          </span>
        )}
        {arrows}
      </div>
      <p className="legende" aria-live="polite">
        {legende}
      </p>
      {last > 0 && (
        <div className="vignettes">
          {photos.map(({ image }, i) => (
            <button
              key={image.src}
              type="button"
              aria-label={`Photo ${i + 1}`}
              aria-current={i === index}
              onClick={() => showPhoto(railRef.current, i)}
            >
              <img
                sizes="100px"
                srcSet={image.srcSet}
                src={image.src}
                width={image.width}
                height={image.height}
                loading="lazy"
                alt=""
              />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        className="visionneuse"
        aria-label="Photo agrandie"
        onKeyDown={handleKeyDown}
        // Échap ferme la fenêtre sans passer par l'historique : on revient alors en arrière
        onClose={() => isFullScreen && close()}
      >
        <button type="button" className="fermer" onClick={close} aria-label="Fermer la photo" />
        <div className="v-scene">
          <div
            className="photos"
            ref={fullRailRef}
            onScroll={(event) => handleScroll(event.currentTarget)}
          >
            {photos.map(({ image, legende: alt }) => (
              <img
                key={image.src}
                sizes="100vw"
                srcSet={image.srcSet}
                src={image.src}
                width={image.width}
                height={image.height}
                loading="lazy"
                alt={alt}
              />
            ))}
          </div>
          {arrows}
        </div>
        <p>{legende}</p>
      </dialog>
    </div>
  );
}
