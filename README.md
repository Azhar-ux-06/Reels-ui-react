# Reelspace — React Short-Video Feed

A responsive short-video feed application built with React and Vite.

Reelspace demonstrates component-based UI development, interactive video controls, scroll-aware playback and responsive web design.

## Features

- Responsive desktop and mobile layouts
- Automatic video playback on scroll
- Automatic pause when reels leave the viewport
- Manual play and pause controls
- Mute and unmute functionality
- Like and unlike reels
- Save and unsave reels
- Follow and unfollow creators
- Share functionality
- Saved reels section
- Responsive navigation
- Accessible interaction controls

## Tech Stack

- React 18
- JavaScript
- Vite
- CSS
- Intersection Observer API
- Web Share API

## Installation

Clone the repository:

    git clone https://github.com/Azhar-ux-06/Reels-ui-react.git

Navigate to the project:

    cd Reels-ui-react

Install dependencies:

    npm install

Start development server:

    npm run dev

## Production Build

    npm run build

Preview production build:

    npm run preview

## Project Structure

    src/
    ├── components/
    │   └── ReelCard.jsx
    ├── App.jsx
    ├── App.css
    └── main.jsx

## Video Configuration

Sample videos are provided through public video URLs.

You can replace them with your own MP4 files by updating the videoUrl property in App.jsx.

For example:

    videoUrl: "/videos/my-reel.mp4"

## Future Improvements

- User authentication
- Backend integration
- Persistent likes and saved reels
- Comments functionality
- Video upload functionality
- User profiles
- Real-time engagement data

## Developer

Azhar Sheikh

GitHub:
https://github.com/Azhar-ux-06
