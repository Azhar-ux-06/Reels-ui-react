import { useMemo, useState } from "react";
import ReelCard from "./components/ReelCard";

const initialReels = [
  {
    id: "reel-1",
    username: "the_open_road",
    displayName: "The Open Road",
    avatar: "R",
    location: "Coastal highway",
    caption: "Somewhere between the mountains and the sea. Take the scenic route. 🌊",
    song: "Original audio · The Open Road",
    videoUrl:
      "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    poster:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&q=85",
    likes: 24800,
    comments: 384,
    shares: 126,
  },
  {
    id: "reel-2",
    username: "cityframes",
    displayName: "City Frames",
    avatar: "C",
    location: "The city after dark",
    caption: "The best stories begin when the city lights come on. ✨",
    song: "Night Drive · City Frames",
    videoUrl:
      "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    poster:
      "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=900&q=85",
    likes: 12600,
    comments: 219,
    shares: 78,
  },
  {
    id: "reel-3",
    username: "weekendfuel",
    displayName: "Weekend Fuel",
    avatar: "W",
    location: "Weekend inspiration",
    caption:
      "A little reminder to make time for the things that make you feel alive. ☀️",
    song: "Good Days · Weekend Fuel",
    videoUrl:
      "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    poster:
      "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=900&q=85",
    likes: 8930,
    comments: 142,
    shares: 51,
  },
];

function Icon({ name, size = 22, filled = false }) {
  const paths = {
    home: <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />,
    compass: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="m15.8 8.2-2.5 5.1-5.1 2.5 2.5-5.1z" />
      </>
    ),
    bookmark: (
      <path
        d="M6 4.8A1.8 1.8 0 0 1 7.8 3h8.4A1.8 1.8 0 0 1 18 4.8V21l-6-3.8L6 21z"
        fill={filled ? "currentColor" : "none"}
      />
    ),
    search: (
      <>
        <circle cx="10.8" cy="10.8" r="6.8" />
        <path d="m16 16 5 5" />
      </>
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

export default function App() {
  const [reels, setReels] = useState(initialReels);
  const [following, setFollowing] = useState(() => new Set());
  const [activeTab, setActiveTab] = useState("For you");
  const [notice, setNotice] = useState("");

  const savedCount = useMemo(
    () => reels.filter((reel) => reel.saved).length,
    [reels]
  );

  const updateReel = (id, updater) => {
    setReels((current) =>
      current.map((reel) =>
        reel.id === id ? updater(reel) : reel
      )
    );
  };

  const toggleLike = (id) => {
    updateReel(id, (reel) => ({
      ...reel,
      liked: !reel.liked,
      likes: reel.likes + (reel.liked ? -1 : 1),
    }));
  };

  const toggleSave = (id) => {
    updateReel(id, (reel) => ({
      ...reel,
      saved: !reel.saved,
    }));
  };

  const toggleFollow = (username) => {
    setFollowing((current) => {
      const next = new Set(current);

      if (next.has(username)) {
        next.delete(username);
      } else {
        next.add(username);
      }

      return next;
    });
  };

  const showNotice = (message) => {
    setNotice(message);

    window.clearTimeout(showNotice.timeout);

    showNotice.timeout = window.setTimeout(() => {
      setNotice("");
    }, 2400);
  };

  const handleShare = async (reel) => {
    const shareData = {
      title: `Reel by @${reel.username}`,
      text: reel.caption,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(
          `${shareData.title}\n${shareData.text}\n${shareData.url}`
        );

        showNotice("Link copied to clipboard");
      } else {
        showNotice("Sharing is not available");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        showNotice("Could not share this reel");
      }
    }
  };

  const navItems = [
    { label: "For you", icon: "home" },
    { label: "Explore", icon: "compass" },
    { label: "Saved", icon: "bookmark" },
  ];

  const visibleReels =
    activeTab === "Saved"
      ? reels.filter((reel) => reel.saved)
      : reels;

  return (
    <main className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#top">
          <span className="brand-mark">
            <span />
          </span>
          reelspace
        </a>

        <nav className="side-nav">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`nav-item ${
                activeTab === item.label ? "selected" : ""
              }`}
              onClick={() => setActiveTab(item.label)}
              type="button"
            >
              <Icon name={item.icon} />
              <span>{item.label}</span>

              {item.label === "Saved" && savedCount > 0 && (
                <span className="nav-count">{savedCount}</span>
              )}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-note">
            <span className="note-orb">✦</span>
            <p>
              Good things happen when you keep exploring.
            </p>
          </div>

          <div className="profile-mini">
            <div className="profile-avatar">A</div>

            <div>
              <strong>Azhar</strong>
              <span>Your profile</span>
            </div>

            <button
              type="button"
              aria-label="Profile options"
              onClick={() => showNotice("Profile settings coming soon")}
            >
              <Icon name="more" />
            </button>
          </div>
        </div>
      </aside>

      <section className="main-content" id="top">
        <header className="topbar">
          <a className="mobile-brand" href="#top">
            <span className="brand-mark">
              <span />
            </span>
            reelspace
          </a>

          <div className="feed-tabs">
            <button
              className={activeTab === "For you" ? "active" : ""}
              onClick={() => setActiveTab("For you")}
              type="button"
            >
              For you
            </button>

            <button
              className={activeTab === "Explore" ? "active" : ""}
              onClick={() => setActiveTab("Explore")}
              type="button"
            >
              Following <span className="live-dot" />
            </button>
          </div>

          <button
            className="top-search"
            type="button"
            aria-label="Search"
            onClick={() => showNotice("Search is coming soon")}
          >
            <Icon name="search" />
          </button>
        </header>

        <div className="feed-layout">
          <div className="feed-column">
            <div className="feed-heading">
              <div>
                <span className="eyebrow">
                  YOUR DAILY DOSE OF DISCOVERY
                </span>

                <h1>
                  {activeTab === "Saved"
                    ? "Saved reels"
                    : activeTab === "Explore"
                      ? "Following"
                      : "Your feed"}
                </h1>
              </div>

              <span className="feed-counter">
                {String(visibleReels.length).padStart(2, "0")} REELS
              </span>
            </div>

            {visibleReels.length > 0 ? (
              <div className="reels-feed" key={activeTab}>
                {visibleReels.map((reel, index) => (
                  <ReelCard
                    key={reel.id}
                    reel={reel}
                    index={index}
                    isFollowing={following.has(reel.username)}
                    onLike={() => toggleLike(reel.id)}
                    onSave={() => toggleSave(reel.id)}
                    onFollow={() => toggleFollow(reel.username)}
                    onShare={() => handleShare(reel)}
                    onNotice={showNotice}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <span>
                  <Icon name="bookmark" size={30} />
                </span>

                <h2>No saved reels yet</h2>

                <p>
                  Tap the bookmark on a reel to keep it here for later.
                </p>

                <button
                  onClick={() => setActiveTab("For you")}
                  type="button"
                >
                  Explore reels
                </button>
              </div>
            )}
          </div>

          <aside className="right-rail">
            <div className="rail-card welcome-card">
              <span className="rail-kicker">
                A LITTLE INSPIRATION
              </span>

              <div className="welcome-art">
                <span>✳</span>
                <span>✦</span>
                <span>✧</span>
              </div>

              <h2>
                Stay curious.
                <br />
                Keep scrolling.
              </h2>

              <p>
                Fresh perspectives, one short video at a time.
              </p>
            </div>

            <div className="rail-card">
              <div className="rail-title">
                <h3>Suggested creators</h3>
                <span>FOR YOU</span>
              </div>

              {reels.map((reel) => (
                <div className="suggestion" key={reel.username}>
                  <div className={`suggestion-avatar avatar-${reel.id}`}>
                    {reel.avatar}
                  </div>

                  <div className="suggestion-copy">
                    <strong>@{reel.username}</strong>
                    <span>{reel.displayName}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleFollow(reel.username)}
                  >
                    {following.has(reel.username)
                      ? "Following"
                      : "Follow"}
                  </button>
                </div>
              ))}
            </div>

            <p className="rail-footer">
              ABOUT · COMMUNITY · PRIVACY
              <br />
              © 2026 REELSPACE
            </p>
          </aside>
        </div>
      </section>

      <nav className="mobile-nav">
        {navItems.map((item) => (
          <button
            key={item.label}
            type="button"
            className={activeTab === item.label ? "active" : ""}
            onClick={() => setActiveTab(item.label)}
            aria-label={item.label}
          >
            <Icon name={item.icon} />
          </button>
        ))}

        <button
          type="button"
          onClick={() => showNotice("Your profile")}
          aria-label="Profile"
        >
          <span className="profile-avatar small">A</span>
        </button>
      </nav>

      {notice && (
        <div className="toast" role="status">
          {notice}
        </div>
      )}
    </main>
  );
}
