import type { LessonVideo } from "../types";

/** Privacy-enhanced YouTube embed with a 16:9 frame and a plain link for when embedding is blocked. */
export default function Video({ video }: { video: LessonVideo }) {
  const params = new URLSearchParams({ rel: "0", modestbranding: "1" });
  if (video.start) params.set("start", String(video.start));
  const watchUrl = `https://www.youtube.com/watch?v=${video.youtubeId}${video.start ? `&t=${video.start}s` : ""}`;
  return (
    <div className="stack">
      <div className="video">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?${params.toString()}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          loading="lazy"
        />
      </div>
      <div className="small muted">
        <b style={{ color: "var(--text)" }}>{video.title}</b> · {video.channel} · <a href={watchUrl} target="_blank" rel="noreferrer">Open on YouTube ↗</a>
      </div>
    </div>
  );
}
