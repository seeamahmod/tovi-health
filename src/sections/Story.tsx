import { useState } from "react";
import { ArrowLeftOutline18, ArrowRightOutline18 } from "../components/icons";
import { Eyebrow, Photo, RoundButton, Stars } from "../components/ui";
import { stories } from "../data/stories";

export function Story() {
  const [index, setIndex] = useState(0);
  const story = stories[index];
  const go = (step: number) => setIndex((index + step + stories.length) % stories.length);

  return (
    <section data-section="08" aria-labelledby="story-title" className="section-y">
      <div className="wrap">
        <div className="flex flex-col gap-8 rounded-panel bg-green p-5 text-white md:flex-row md:items-center md:p-8 lg:gap-16 lg:p-12">
          <div key={story.image} className={index ? "settle shrink-0" : "shrink-0"}>
            <Photo name={story.image} alt={story.alt} sizes="(width >= 1024px) 400px, 100vw" parallax={0.9} className="aspect-[5/4] w-full rounded-tile md:aspect-[3/4] md:w-[270px] lg:aspect-auto lg:h-120 lg:w-[360px] desk:w-[400px]" imgClassName="max-lg:object-[50%_25%]" />
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-7 lg:gap-9">
            <h2 id="story-title">
              <Eyebrow index="06" className="text-mint!">
                Patient stories
              </Eyebrow>
            </h2>
            <figure aria-live="polite" className="contents">
              <blockquote key={story.name} className="settle font-serif text-[clamp(1.75rem,1.4rem+1.5vw,2.75rem)] leading-[1.18] tracking-[-0.02em] lg:min-h-52">
                “{story.quote}”
              </blockquote>
              <div className="flex flex-wrap items-center justify-between gap-6 lg:mt-0">
                <figcaption className="grid gap-1">
                  <Stars size={16} className="pb-2 text-mint" />
                  <span className="t-h4 tracking-normal!">{story.name}</span>
                  <span className="t-small text-mint">{story.meta}</span>
                </figcaption>
                <div className="flex items-center gap-3">
                  <span className="t-small font-medium text-mint">
                    0{index + 1} / 0{stories.length}
                  </span>
                  <RoundButton icon={ArrowLeftOutline18} label="Previous story" tone="white" onClick={() => go(-1)} />
                  <RoundButton icon={ArrowRightOutline18} label="Next story" tone="mint" onClick={() => go(1)} />
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
