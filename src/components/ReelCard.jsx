import { useRef, useState, useEffect } from "react";

export default function ReelCard({ reel, onLike, onSave, onFollow }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [inView, setInView] = useState(false);

  // Auto-play/pause based on scroll position (real feature — not in the
  // original vanilla JS version, added because a plain <video> tag
  // doesn't pause off-screen clips on its own)
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) {
          videoRef.current?.play().catch(() => {});
        } else {
          videoRef.current?.pause();
        }
      },
      { threshold: 0.6 }
    );

    if (videoRef.current) observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  const toggleMute = () => setMuted((m) => !m);

  return (
    <div className="reel-card">
      <video
        ref={videoRef}
        src={reel.videoUrl}
        muted={muted}
        loop
        playsInline
        onClick={toggleMute}
      />

      <div className="reel-overlay">
        <div className="reel-info">
          <span className="username">@{reel.username}</span>
          <button
            className={`follow-btn ${reel.following ? "following" : ""}`}
            onClick={onFollow}
          >
            {reel.following ? "Following" : "Follow"}
          </button>
          <p className="caption">{reel.caption}</p>
        </div>

        <div className="reel-actions">
          <button onClick={onLike} className={reel.liked ? "active" : ""}>
            {reel.liked ? "❤️" : "🤍"}
            <span>{reel.likes}</span>
          </button>
          <button onClick={onSave} className={reel.saved ? "active" : ""}>
            {reel.saved ? "🔖" : "📑"}
          </button>
          <button onClick={toggleMute}>{muted ? "🔇" : "🔊"}</button>
        </div>
      </div>

      {!inView && <div className="paused-indicator">⏸ paused</div>}
    </div>
  );
}