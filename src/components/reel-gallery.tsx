import { reels } from "@/lib/reels";
import { ReelPlayer } from "@/components/reel-player";

/** `only` picks reels by id, in that order (the homepage shows four); without it, every reel is shown. */
export function ReelGallery({ id = "reels", only }: { id?: string; only?: readonly string[] }) {
  const shown = only ? only.flatMap((wanted) => reels.filter((reel) => reel.id === wanted)) : reels;
  return (
    <section className="reel-section" aria-labelledby={`${id}-title`}>
      <div className="shell section-space">
        <div className="reel-introduction">
          <h2 id={`${id}-title`} data-split>See France <span className="tone-muted">on stage.</span></h2>
          <p data-reveal>Excerpts from her talks, panels and events. Press play, sound on.</p>
        </div>
        {/* data-reels (not data-count, which drives the number count-up) tells the layout how many reels there are. */}
        <div className="reel-grid" data-reels={shown.length} data-reveal="stagger">
          {shown.map(reel => (
            <figure className="reel-figure" id={`${id}-${reel.id}`} key={reel.id}>
              <ReelPlayer {...reel} descriptionId={`${id}-${reel.id}-description`} />
              <figcaption>
                <h3>{reel.title}</h3>
                <p>{reel.context}</p>
                <span className="sr-only" id={`${id}-${reel.id}-description`}>{reel.description}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
