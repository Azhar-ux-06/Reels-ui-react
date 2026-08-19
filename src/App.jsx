import { useState } from "react";
import ReelCard from "./components/ReelCard";
import "./App.css";

const initialReels = [
  {
    id: 1,
    username: "traveler_raj",
    caption: "Sunset at Marine Drive 🌅",
    videoUrl: "/Videos/reel1.mp4",
    likes: 245,
    liked: false,
    saved: false,
    following: false,
  },
  {
    id: 2,
    username: "foodie_priya",
    caption: "Best street food in Indore 🌶️",
    videoUrl: "/Videos/reel2.mp4",
    likes: 512,
    liked: false,
    saved: false,
    following: false,
  },
  {
    id: 3,
    username: "fitness_amit",
    caption: "Morning workout routine 💪",
    videoUrl: "/Videos/reel3.mp4",
    likes: 189,
    liked: false,
    saved: false,
    following: false,
  },
];

export default function App() {
  const [reels, setReels] = useState(initialReels);

  const toggleLike = (id) => {
    setReels((prev) =>
      prev.map((reel) =>
        reel.id === id
          ? {
              ...reel,
              liked: !reel.liked,
              likes: reel.liked ? reel.likes - 1 : reel.likes + 1,
            }
          : reel
      )
    );
  };

  const toggleSave = (id) => {
    setReels((prev) =>
      prev.map((reel) =>
        reel.id === id ? { ...reel, saved: !reel.saved } : reel
      )
    );
  };

  const toggleFollow = (id) => {
    setReels((prev) =>
      prev.map((reel) =>
        reel.id === id ? { ...reel, following: !reel.following } : reel
      )
    );
  };

  return (
    <div className="reels-container">
      {reels.map((reel) => (
        <ReelCard
          key={reel.id}
          reel={reel}
          onLike={() => toggleLike(reel.id)}
          onSave={() => toggleSave(reel.id)}
          onFollow={() => toggleFollow(reel.id)}
        />
      ))}
    </div>
  );
}