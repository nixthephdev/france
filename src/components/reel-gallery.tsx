import { reels } from "@/lib/reels";
import { ReelPlayer } from "@/components/reel-player";

export function ReelGallery({ id = "reels" }: { id?: string }) {
  return (
    <section className="reel-section" aria-labelledby={`${id}-title`}>
      <div className="shell section-space">
        <div className="reel-introduction">
          <h2 id={`${id}-title`} data-split>In her own words.</h2>
          <p data-reveal>Short excerpts from France’s talks and conversations. Choose a reel to play with sound.</p>
        </div>
        <div className="reel-grid" data-reveal="stagger">
          {reels.map(reel => (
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
