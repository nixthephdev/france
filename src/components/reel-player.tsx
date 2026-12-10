"use client";

import { useEffect, useRef, useState } from "react";
import { getImageProps } from "next/image";
import { Play } from "lucide-react";

type ReelPlayerProps = {
  title: string;
  src: string;
  poster: string;
  duration: string;
  descriptionId: string;
};

export function ReelPlayer({ title, src, poster, duration, descriptionId }: ReelPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playRef = useRef<HTMLButtonElement>(null);
  const [started, setStarted] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    return () => { video?.pause(); };
  }, []);

  async function play() {
    const video = videoRef.current;
    if (!video) return;
    setFailed(false);
    if (video.error) video.load();
    video.controls = true;
    try {
      await video.play();
    } catch {
      video.controls = false;
      setFailed(true);
    }
  }

  return (
    <div className="reel-player">
      <video
        ref={videoRef}
        width="720"
        height="1280"
        src={src}
        // Optimised poster (resized, modern format): the full-size JPEGs cost ~150 KB each at thumbnail size.
        poster={getImageProps({ src: poster, alt: "", width: 320, height: 569 }).props.src}
        preload="none"
        playsInline
        controls={started}
        tabIndex={started ? 0 : -1}
        aria-label={title}
        aria-describedby={descriptionId}
        onPlay={(event) => {
          const current = event.currentTarget;
          current.closest("section")?.querySelectorAll("video").forEach(video => {
            if (video !== current) video.pause();
          });
          if (document.activeElement === playRef.current) current.focus();
          setStarted(true);
          setFailed(false);
        }}
        onError={() => { setFailed(true); setStarted(false); }}
      >
        <a href={src}>Open {title}</a>
      </video>
      {!started && (
        <button ref={playRef} className="reel-play" type="button" data-cursor={failed ? "Retry" : "Play"} onClick={play} aria-label={`${failed ? "Retry" : "Play"} ${title}`}>
          <span className="reel-play-icon"><Play size={27} aria-hidden="true" /></span>
          <span className="reel-play-label">{failed ? "Try again" : "Play reel"}<span>{duration}</span></span>
        </button>
      )}
      {failed && (
        <p className="reel-error" role="alert">This reel couldn’t play. Try again or <a href={src}>open the video</a>.</p>
      )}
    </div>
  );
}
