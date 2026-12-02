import type { DevlogItem } from "../../types/Devlog";

type DevlogCardProps = {
  devlog: DevlogItem;
  slideNumber: number;
  slideCount: number;
};

const arrowUpRightUrl = new URL(
  "../../../../assets/icons/arrow-up-right.svg",
  import.meta.url,
).href;

export default function DevlogCard({
  devlog,
  slideNumber,
  slideCount,
}: DevlogCardProps) {
  return (
    <li
      className="devlogs__slide"
      data-devlog-slide
      role="group"
      aria-roledescription="slide"
      aria-label={`${slideNumber} of ${slideCount}`}
    >
      <article className={`devlogs__card devlogs__card--${devlog.accent}`}>
        <div className="devlogs__card-content">
          <div className="devlogs__card-meta">
            <span className="devlogs__tag">{devlog.category}</span>
            <time dateTime={devlog.dateTime}>{devlog.dateLabel}</time>
          </div>

          <h3 className="devlogs__card-title">{devlog.title}</h3>
          <p className="devlogs__card-excerpt">{devlog.excerpt}</p>
        </div>

        <div className="devlogs__card-footer">
          <div className="devlogs__author">
            <img
              className="devlogs__author-image"
              src={devlog.author.image}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span>{devlog.author.name}</span>
          </div>

          <button
            className="devlogs__article-button"
            type="button"
            aria-disabled="true"
            aria-label={`Read this article: ${devlog.title}. Article page is not connected yet.`}
          >
            <span>Read this article</span>
            <img src={arrowUpRightUrl} alt="" aria-hidden="true" />
          </button>
        </div>
      </article>
    </li>
  );
}
