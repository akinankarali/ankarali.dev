"use client";

import { useMemo, useState } from "react";

type SpotifyPlayerProps = {
  title: string;
  url: string;
};

export function SpotifyPlayer({ title, url }: SpotifyPlayerProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const embedUrl = useMemo(() => toSpotifyEmbedUrl(url), [url]);

  return (
    <section className="player" aria-labelledby="player-title">
      <div className="window-titlebar">
        <span id="player-title">MY MIXTAPE</span>
        <span className="window-controls" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      </div>

      <div className="player-screen">
        <div className="player-display">
          <span className="player-index">01</span>
          <div>
            <p>NOW PLAYING</p>
            <strong>{title}</strong>
          </div>
        </div>
        <div className="equalizer" aria-hidden="true">
          {Array.from({ length: 18 }, (_, index) => (
            <i key={index} style={{ animationDelay: `${(index % 6) * -90}ms` }} />
          ))}
        </div>
      </div>

      {embedUrl ? (
        isLoaded ? (
          <iframe
            className="spotify-embed"
            src={embedUrl}
            title={`${title} Spotify player`}
            width="100%"
            height="152"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        ) : (
          <button className="player-load" type="button" onClick={() => setIsLoaded(true)}>
            <span aria-hidden="true">▶</span>
            Load the mixtape
          </button>
        )
      ) : (
        <div className="player-empty">
          <span>TAPE MISSING</span>
          <p>Add a Spotify playlist from the admin panel.</p>
        </div>
      )}

      <div className="player-footer" aria-hidden="true">
        <span>44 KHZ</span>
        <span>STEREO</span>
        <span>∞ KBPS</span>
      </div>
    </section>
  );
}

function toSpotifyEmbedUrl(value: string) {
  if (!value) return "";

  try {
    const parsed = new URL(value);
    if (parsed.hostname !== "open.spotify.com") return "";

    const path = parsed.pathname.replace(/^\/embed\//, "/");
    const match = path.match(/^\/(playlist|album|track|artist|show|episode)\/([a-zA-Z0-9]+)/);
    return match ? `https://open.spotify.com/embed/${match[1]}/${match[2]}?utm_source=generator&theme=0` : "";
  } catch {
    return "";
  }
}
