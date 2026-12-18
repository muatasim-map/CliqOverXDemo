export type ProjectMediaConfig =
  | {
      kind: 'empty';
      label: string;
    }
  | {
      kind: 'image' | 'screenshot' | 'mobile';
      src: string;
      alt: string;
      width?: number;
      height?: number;
    }
  | {
      kind: 'video';
      src: string;
      poster?: string;
      ariaLabel: string;
    };

/**
 * Configurable media canvas for Selected Work cards.
 * Supports empty placeholder canvases, images, website/mobile screenshots, and videos
 * while preserving the `.case__img` parallax target for `scene:work`.
 */
export default function ProjectMedia({ media }: { media: ProjectMediaConfig }) {
  if (media.kind === 'empty') {
    return (
      <div className="case__media case__media--empty">
        <div className="case__img case__canvas" aria-label={media.label} role="img" />
      </div>
    );
  }

  if (media.kind === 'video') {
    return (
      <div className="case__media">
        <video
          className="case__img"
          src={media.src}
          poster={media.poster}
          aria-label={media.ariaLabel}
          autoPlay
          muted
          loop
          playsInline
        />
      </div>
    );
  }

  return (
    <div className={`case__media${media.kind === 'mobile' ? ' case__media--mobile' : ''}`}>
      <img
        className="case__img"
        src={media.src}
        width={media.width ?? 1600}
        height={media.height ?? 1000}
        alt={media.alt}
        loading="lazy"
      />
    </div>
  );
}
