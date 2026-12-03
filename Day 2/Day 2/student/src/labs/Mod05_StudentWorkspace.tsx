import React, { useState } from 'react';

export const Mod05_StudentWorkspace: React.FC = () => {
  const [playing, setPlaying] = useState('');
  const [liked, setLiked] = useState<string[]>([]);
  const [saved, setSaved] = useState<string[]>([]);

  const videos = [
    {
      title: 'Introduction to Youtube',
      channel: 'Youtube',
      duration: '12:45',
      color: '#FAD9E2',
      icon: '▶️'
    },
    {
      title: 'Understanding Maths',
      channel: 'Math Mountain',
      duration: '18:30',
      color: '#E6D9F2',
      icon: '📐'
    },
    {
      title: 'How to get better at public speaking?',
      channel: 'Self Worth',
      duration: '09:20',
      color: '#FCE0D5',
      icon: '🎤'
    }
  ];

  const toggleLike = (
    e: React.MouseEvent<HTMLButtonElement>,
    title: string
  ) => {
    e.stopPropagation();

    if (liked.includes(title)) {
      setLiked(liked.filter(item => item !== title));
    } else {
      setLiked([...liked, title]);
    }
  };

  const toggleSave = (
    e: React.MouseEvent<HTMLButtonElement>,
    title: string
  ) => {
    e.stopPropagation();

    if (saved.includes(title)) {
      setSaved(saved.filter(item => item !== title));
    } else {
      setSaved([...saved, title]);
    }
  };

  return (
    <div style={{
      padding: '30px',
      backgroundColor: '#FFF1E8',
      minHeight: '100vh',
      fontFamily: 'Arial, sans-serif'
    }}>

      <div style={{
        backgroundColor: '#702D46',
        padding: '28px',
        borderRadius: '16px',
        marginBottom: '25px',
        textAlign: 'center',
        borderBottom: '5px solid #F3A68B'
      }}>
        <h1 style={{
          color: '#FFFFFF',
          margin: '0 0 10px',
          fontSize: '28px'
        }}>
          ▶ Video Library
        </h1>

        <p style={{
          color: '#F9DCE5',
          margin: 0
        }}>
          Click a video to play or use the buttons to Like and Save.
        </p>
      </div>

      <div style={{
        backgroundColor: '#F3DCE3',
        padding: '16px',
        borderRadius: '10px',
        marginBottom: '22px',
        color: '#702D46',
        fontWeight: 'bold',
        borderLeft: '5px solid #C65B72'
      }}>
        ▶ Now Playing: {playing || 'No video selected'}
      </div>

      {videos.map((video) => (
        <div
          key={video.title}
          onClick={() => setPlaying(video.title)}
          style={{
            backgroundColor: '#FFFFFF',
            padding: '20px',
            borderRadius: '14px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            cursor: 'pointer',
            border: '2px solid #EBD5DC'
          }}
        >

          <div style={{
            backgroundColor: video.color,
            width: '65px',
            height: '65px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '30px',
            flexShrink: 0
          }}>
            {video.icon}
          </div>

          <div style={{ flex: 1 }}>
            <h3 style={{
              color: '#702D46',
              margin: '0 0 7px'
            }}>
              {video.title}
            </h3>

            <p style={{
              color: '#806575',
              margin: '0 0 6px'
            }}>
              {video.channel}
            </p>

            <small style={{ color: '#A58A98' }}>
              ⏱ {video.duration}
            </small>
          </div>

          <button
            onClick={(e) => toggleLike(e, video.title)}
            style={{
              backgroundColor: liked.includes(video.title)
                ? '#702D46' : '#FAD9E2',
              color: liked.includes(video.title)
                ? '#FFFFFF' : '#702D46',
              border: 'none',
              padding: '11px 16px',
              borderRadius: '9px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            {liked.includes(video.title) ? '♥ Liked' : '♡ Like'}
          </button>

          <button
            onClick={(e) => toggleSave(e, video.title)}
            style={{
              backgroundColor: saved.includes(video.title)
                ? '#C65B72' : '#FCE0D5',
              color: saved.includes(video.title)
                ? '#FFFFFF' : '#873D53',
              border: 'none',
              padding: '11px 16px',
              borderRadius: '9px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            {saved.includes(video.title) ? '✓ Saved' : '＋ Save'}
          </button>

        </div>
      ))}

      <div style={{
        backgroundColor: '#702D46',
        color: '#F9DCE5',
        padding: '19px',
        borderRadius: '12px',
        marginTop: '25px',
        textAlign: 'center',
        fontWeight: 'bold',
        borderTop: '4px solid #F3A68B'
      }}>
        ✨ Event Log: Click a video or try the Like and Save buttons!
      </div>

    </div>
  );
};