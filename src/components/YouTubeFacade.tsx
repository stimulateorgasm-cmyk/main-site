import { useState, useCallback } from 'react';
import { Play, Loader2 } from 'lucide-react';

interface YouTubeFacadeProps {
  videoId: string;
  title?: string;
  className?: string;
}

export function YouTubeFacade({ videoId, title, className = '' }: YouTubeFacadeProps) {
  const [state, setState] = useState<"preview" | "loading" | "playing">("preview");
  const [thumbnailError, setThumbnailError] = useState(false);

  const handleClick = useCallback(() => {
    setState("loading");
  }, []);

  const handleIframeLoad = useCallback(() => {
    setState("playing");
  }, []);

  // Iframe — video is playing
  if (state === "playing" || state === "loading") {
    return (
      <div className={`aspect-video rounded-xl overflow-hidden bg-black relative ${className}`}>
        {state === "loading" && (
          <div className="absolute inset-0 flex items-center justify-center bg-muted z-10">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        )}
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title || 'YouTube video'}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={handleIframeLoad}
        />
      </div>
    );
  }

  // Preview state
  return (
    <div
      className={`aspect-video rounded-xl overflow-hidden bg-muted relative group cursor-pointer ${className}`}
      onClick={handleClick}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleClick(); }}
      role="button"
      tabIndex={0}
      aria-label={title ? `Воспроизвести: ${title}` : 'Воспроизвести видео'}
    >
      {/* Thumbnail — with error fallback */}
      {!thumbnailError ? (
        <img
          src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`} width="480" height="360"
          alt={title || ''}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={() => setThumbnailError(true)}
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-muted to-muted/50" />
      )}

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors" />
      
      {/* Play button */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/90 group-hover:bg-white shadow-lg group-hover:scale-110 transition-all duration-200 flex items-center justify-center">
          <Play className="w-6 h-6 md:w-7 md:h-7 text-foreground ml-0.5" fill="currentColor" />
        </div>
      </div>
    </div>
  );
}
