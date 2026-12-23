import { useEffect, useRef, useState } from "react";

function Icon({ name, size = 23, filled = false }) {
  const paths = {
    heart: (
      <path
        d="M20.8 8.8c0 5.2-8.8 10-8.8 10S3.2 14 3.2 8.8A4.7 4.7 0 0 1 12 6.4a4.7 4.7 0 0 1 8.8 2.4Z"
        fill={filled ? "currentColor" : "none"}
      />
    ),
    comment: (
      <>
        <path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l1.5-3A7.5 7.5 0 1 1 20 11.5Z" />
        <path d="M8.5 11.5h7M8.5 14.5h4" />
      </>
    ),
    send: (
      <>
        <path d="m21 3-7.5 18-3.2-7.3L3 10.5z" />
        <path d="M10.3 13.7 21 3" />
      </>
    ),
    bookmark: (
      <path
        d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-3.8L6 21z"
        fill={filled ? "currentColor" : "none"}
      />
    ),
    volume: (
      <>
        <path d="M4 10v4h4l5 4V6l-5 4z" />
        <path d="M16 9a5 5 0 0 1 0 6m2-9a9 9 0 0 1 0 12" />
      </>
    ),
    mute: (
      <>
        <path d="M4 10v4h4l5 4V6l-5 4z" />
        <path d="m17 9 5 6m0-6-5 6" />
      </>
    ),
    play: (
      <path
        d="m8 5 11 7-11 7z"
        fill="currentColor"
        stroke="none"
      />
    ),
    pause: (
      <path
        d="M8 5h3v14H8zM15 5h3v14h-3z"
        fill="currentColor"
        stroke="none"
      />
    ),
    more: (
      <>
        <circle cx="5" cy="12" r="1" fill="currentColor" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
        <circle cx="19" cy="12" r="1" fill="currentColor" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function formatCount(value) {
  if (value >= 1000) {
    return `${(value / 1000)
      .toFixed(value >= 10000 ? 0 : 1)
      .replace(".0", "")}k`;
  }

  return value.toString();
}

export default function ReelCard({
  reel,
  index,
  isFollowing,
  onLike,
  onSave,
  onFollow,
  onShare,
  onNotice,
}) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);

  const [muted, setMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [showPlayState, setShowPlayState] = useState(false);

  const playStateTimer = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const video = videoRef.current;

    if (!card || !video) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const shouldPlay =
          entry.isIntersecting &&
          entry.intersectionRatio >= 0.65;

        if (shouldPlay && !videoFailed) {
          video.play().catch(() => {
            setIsPlaying(false);
          });
        } else {
          video.pause();
        }
      },
      {
        threshold: [0, 0.25, 0.5, 0.65, 0.85, 1],
      }
    );

    observer.observe(card);

    return () => {
      observer.disconnect();
      video.pause();
      window.clearTimeout(playStateTimer.current);
    };
  }, [videoFailed]);

  const togglePlayback = async () => {
    const video = videoRef.current;

    if (!video || videoFailed) return;

    if (video.paused) {
      try {
        await video.play();
      } catch {
        onNotice("This video couldn't be played");
      }
    } else {
      video.pause();
    }

    setShowPlayState(true);

    window.clearTimeout(playStateTimer.current);

    playStateTimer.current = window.setTimeout(() => {
      setShowPlayState(false);
    }, 650);
  };

  const toggleMute = (event) => {
    event.stopPropagation();
    setMuted((current) => !current);
  };

  const handleDoubleClick = () => {
    if (!reel.liked) {
      onLike();
    }
  };

  return (
    <article
      className="reel-card"
      ref={cardRef}
      aria-label={`Reel by ${reel.displayName}`}
    >
      <div
        className={`reel-media ${
          videoFailed ? "media-fallback" : ""
        }`}
      >
        <img
          className="reel-poster"
          src={reel.poster}
          alt=""
          aria-hidden="true"
        />

        {!videoFailed && (
          <video
            ref={videoRef}
            className="reel-video"
            src={reel.videoUrl}
            poster={reel.poster}
            muted={muted}
            loop
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => setVideoFailed(true)}
            onClick={togglePlayback}
            onDoubleClick={handleDoubleClick}
            aria-label={`Video: ${reel.caption}`}
          />
        )}

        <div className="media-shade" />

        {videoFailed && (
          <div className="video-error" role="status">
            <span>Video preview unavailable</span>
            <small>
              Replace this sample clip with your own video.
            </small>
          </div>
        )}

        {showPlayState && !videoFailed && (
          <div className="play-feedback" aria-hidden="true">
            <Icon
              name={isPlaying ? "play" : "pause"}
              size={34}
            />
          </div>
        )}

        <div className="reel-topline">
          <span className="reel-index">
            REEL / {String(index + 1).padStart(2, "0")}
          </span>

          <button
            className="sound-button"
            type="button"
            onClick={toggleMute}
            aria-label={muted ? "Unmute video" : "Mute video"}
          >
            <Icon
              name={muted ? "mute" : "volume"}
              size={18}
            />
          </button>
        </div>

        <div className="reel-content">
          <div className="creator-row">
            <div className={`creator-avatar avatar-${reel.id}`}>
              {reel.avatar}
            </div>

            <div className="creator-details">
              <strong>@{reel.username}</strong>
              <span>{reel.location}</span>
            </div>

            <button
              className={`follow-button ${
                isFollowing ? "is-following" : ""
              }`}
              type="button"
              onClick={onFollow}
            >
              {isFollowing ? "Following" : "Follow"}
            </button>
          </div>

          <p className="reel-caption">{reel.caption}</p>

          <div className="audio-line">
            <span className="audio-bars">♫</span>
            <span>{reel.song}</span>
          </div>
        </div>

        <div className="reel-actions">
          <button
            className={`action-button ${
              reel.liked ? "liked" : ""
            }`}
            type="button"
            onClick={onLike}
            aria-label={reel.liked ? "Unlike reel" : "Like reel"}
            aria-pressed={Boolean(reel.liked)}
          >
            <span className="action-icon">
              <Icon name="heart" filled={reel.liked} />
            </span>
            <span>{formatCount(reel.likes)}</span>
          </button>

          <button
            className="action-button"
            type="button"
            onClick={() => onNotice("Comments are coming soon")}
            aria-label={`${reel.comments} comments`}
          >
            <span className="action-icon">
              <Icon name="comment" />
            </span>
            <span>{formatCount(reel.comments)}</span>
          </button>

          <button
            className="action-button"
            type="button"
            onClick={onShare}
            aria-label="Share reel"
          >
            <span className="action-icon">
              <Icon name="send" />
            </span>
            <span>{formatCount(reel.shares)}</span>
          </button>

          <button
            className={`action-button save-action ${
              reel.saved ? "saved" : ""
            }`}
            type="button"
            onClick={onSave}
            aria-label={reel.saved ? "Remove saved reel" : "Save reel"}
            aria-pressed={Boolean(reel.saved)}
          >
            <span className="action-icon">
              <Icon name="bookmark" filled={reel.saved} />
            </span>
            <span>{reel.saved ? "Saved" : "Save"}</span>
          </button>

          <button
            className="action-button more-action"
            type="button"
            onClick={() => onNotice("More options coming soon")}
            aria-label="More reel options"
          >
            <span className="action-icon">
              <Icon name="more" />
            </span>
          </button>
        </div>
      </div>

      <div className="reel-progress" aria-hidden="true">
        <span />
      </div>
    </article>
  );
}
