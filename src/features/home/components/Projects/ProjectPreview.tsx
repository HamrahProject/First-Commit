import { useEffect, useRef, useState } from 'react';

type ProjectPreviewProps = { name: string; url: string };

export default function ProjectPreview({ name, url }: ProjectPreviewProps) {
  const container = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3333334);

  useEffect(() => {
    const element = container.current;
    if (!element) return;

    const resize = (): void => setScale(element.clientWidth / 1440);
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="project-preview" ref={container} aria-hidden="true">
      <iframe
        src={url}
        title={'Live preview of ' + name}
        loading="lazy"
        tabIndex={-1}
        referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin"
        style={{ transform: 'scale(' + scale + ')' }}
      />
    </div>
  );
}
