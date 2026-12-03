
import React, { useState } from "react";

interface Video {
  id: number;
  title: string;
  channel: string;
  views: string;
  duration: string;
  liked: boolean;
  saved: boolean;
}

const initialVideos: Video[] = [
  {
    id: 1,
    title: "Learn React JS From Scratch",
    channel: "Code With Harry",
    views: "120K views",
    duration: "15:30",
    liked: false,
    saved: false,
  },
  {
    id: 2,
    title: "JavaScript Full Course",
    channel: "Programming Hub",
    views: "250K views",
    duration: "25:45",
    liked: false,
    saved: false,
  },
  {
    id: 3,
    title: "HTML and CSS Tutorial",
    channel: "Web Development",
    views: "90K views",
    duration: "18:20",
    liked: false,
    saved: false,
  },
];

export function Mod04_StudentWorkspace() {
  const [videos, setVideos] = useState<Video[]>(initialVideos);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [message, setMessage] = useState(
    "Click a video card or its buttons!"
  );

  // Open video when card is clicked
  const openVideo = (video: Video) => {
    setSelectedVideo(video);
    setMessage("Video opened: " + video.title);
  };

  // Like button
  const handleLike = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    e.stopPropagation();

    setVideos((prev) =>
      prev.map((video) =>
        video.id === id
          ? { ...video, liked: !video.liked }
          : video
      )
    );

    setMessage("Like button clicked!");
  };

  // Save button
  const handleSave = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    e.stopPropagation();

    setVideos((prev) =>
      prev.map((video) =>
        video.id === id
          ? { ...video, saved: !video.saved }
          : video
      )
    );

    setMessage("Save button clicked!");
  };

  // Dismiss button
  const handleDismiss = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    e.stopPropagation();

    setVideos((prev) =>
      prev.filter((video) => video.id !== id)
    );

    if (selectedVideo?.id === id) {
      setSelectedVideo(null);
    }

    setMessage("Video dismissed!");
  };

  // Reset video list
  const resetVideos = () => {
    setVideos(initialVideos);
    setSelectedVideo(null);
    setMessage("Video list has been reset!");
  };

  // CSS styles
  const cardStyle: React.CSSProperties = {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "18px",
    marginBottom: "15px",
    cursor: "pointer",
    backgroundColor: "#ffffff",
    color: "#222",
  };

  const buttonStyle: React.CSSProperties = {
    padding: "9px 14px",
    margin: "5px",
    border: "none",
    borderRadius: "6px",
    color: "white",
    cursor: "pointer",
    fontWeight: "bold",
  };

  return (
    <div
      style={{
        padding: "25px",
        backgroundColor: "#f1f5f9",
        minHeight: "500px",
        fontFamily: "Arial",
        color: "#222",
      }}
    >
      <h2 style={{ color: "#1d4ed8" }}>
        ▶ YouTube Video List
      </h2>

      <p>
        Click a video card to open it. Use Like, Save or
        Dismiss without opening the card.
      </p>

      {/* Event Log */}
      <div
        style={{
          padding: "15px",
          backgroundColor: "#dbeafe",
          borderRadius: "8px",
          marginBottom: "20px",
        }}
      >
        <strong>Event Log: </strong>
        {message}
      </div>

      {/* Reset Button */}
      <button
        onClick={resetVideos}
        style={{
          ...buttonStyle,
          backgroundColor: "#2563eb",
          marginBottom: "15px",
        }}
      >
        ↻ Reset Videos
      </button>

      {/* Video List */}
      {videos.length === 0 && (
        <p>No videos available. Click Reset Videos.</p>
      )}

      {videos.map((video) => (
        <div
          key={video.id}
          onClick={() => openVideo(video)}
          style={{
            ...cardStyle,
            border:
              selectedVideo?.id === video.id
                ? "2px solid #2563eb"
                : "1px solid #ccc",
          }}
        >
          <h3>🎬 {video.title}</h3>

          <p>Channel: {video.channel}</p>

          <p>
            Views: {video.views} | Duration: {video.duration}
          </p>

          {/* Like Button */}
          <button
            onClick={(e) => handleLike(e, video.id)}
            style={{
              ...buttonStyle,
              backgroundColor: video.liked
                ? "#15803d"
                : "#16a34a",
            }}
          >
            {video.liked ? "❤️ Liked" : "👍 Like"}
          </button>

          {/* Save Button */}
          <button
            onClick={(e) => handleSave(e, video.id)}
            style={{
              ...buttonStyle,
              backgroundColor: video.saved
                ? "#7c3aed"
                : "#6366f1",
            }}
          >
            {video.saved ? "✓ Saved" : "🔖 Save"}
          </button>

          {/* Dismiss Button */}
          <button
            onClick={(e) => handleDismiss(e, video.id)}
            style={{
              ...buttonStyle,
              backgroundColor: "#dc2626",
            }}
          >
            🗑 Dismiss
          </button>
        </div>
      ))}

      {/* Selected Video Details */}
      {selectedVideo && (
        <div
          style={{
            backgroundColor: "#dbeafe",
            padding: "20px",
            borderRadius: "10px",
            marginTop: "20px",
            border: "2px solid #2563eb",
          }}
        >
          <h3>▶ Currently Opened Video</h3>

          <h4>{selectedVideo.title}</h4>

          <p>Channel: {selectedVideo.channel}</p>

          <p>Duration: {selectedVideo.duration}</p>

          <button
            onClick={() => setSelectedVideo(null)}
            style={{
              ...buttonStyle,
              backgroundColor: "#475569",
            }}
          >
            Close Video
          </button>
        </div>
      )}
    </div>
  );
}
