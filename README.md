# Reels UI Clone (React)

An Instagram Reels-style UI, rebuilt in React. Started as a frontend
practice project (learned the base layout/interaction ideas from a
YouTube tutorial), then rebuilt with React and extended with the
following:

## What's different from the original vanilla JS version
- Rebuilt entirely in **React** — component structure (`ReelCard`),
  state managed with `useState` instead of direct DOM manipulation
- **Auto-play/pause on scroll** using `IntersectionObserver` — video
  only plays when it's actually in view
- **Per-reel state** for like/save/follow/mute handled through props
  and state lifting, not global variables

## Features
- Like / Unlike (with live count)
- Follow / Unfollow
- Save / Unsave
- Mute / Unmute toggle
- Snap scrolling
- Scroll-based autoplay

## Tech Stack
React, Vite, CSS

## Setup
```
npm install
npm run dev
```

## Still to add
- Unit tests (Jest/React Testing Library)
- Real video upload/backend instead of static sample clips