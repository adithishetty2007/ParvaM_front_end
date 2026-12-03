import React, { useState } from "react";

type Activity = {
  id: number;
  title: string;
  category: string;
  author: string;
  likes: number;
};

export const Mod03_StudentWorkspace: React.FC = () => {
  const [likes, setLikes] = useState(42);
  const [activities, setActivities] = useState<Activity[]>([
    {
      id: 1,
      title: "Our team won the coding challenge!",
      category: "💻 Technology",
      author: "Computer Science Club",
      likes: 28,
    },
    {
      id: 2,
      title: "Amazing moments from cultural day!",
      category: "🎭 Culture",
      author: "Campus Creators",
      likes: 36,
    },
    {
      id: 3,
      title: "Football practice starts this Friday!",
      category: "⚽ Sports",
      author: "SJBIT Sports Club",
      likes: 19,
    },
  ]);

  const [newTitle, setNewTitle] = useState("");

  // Functional updater: safely adds 3
  const addThreeLikes = () => {
    setLikes(prev => prev + 1);
    setLikes(prev => prev + 1);
    setLikes(prev => prev + 1);
  };

  // Immutable array update
  const addActivity = () => {
    if (!newTitle.trim()) return;

    const newActivity: Activity = {
      id: Date.now(),
      title: newTitle,
      category: "✨ Student Update",
      author: "You",
      likes: 0,
    };

    setActivities(prev => [newActivity, ...prev]);
    setNewTitle("");
  };

  // Immutable object update
  const likeActivity = (id: number) => {
    setActivities(prev =>
      prev.map(activity =>
        activity.id === id
          ? { ...activity, likes: activity.likes + 1 }
          : activity
      )
    );
  };

  const resetScore = () => {
    setLikes(42);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "#f3f0ff",
      padding: "28px 16px",
      fontFamily: "Arial, sans-serif",
      color: "#25213b"
    }}>
      <div style={{ maxWidth: "720px", margin: "auto" }}>

        <header style={{
          background: "linear-gradient(135deg, #5941a9, #a17be8)",
          color: "white",
          padding: "28px",
          borderRadius: "20px",
          marginBottom: "22px"
        }}>
          <p style={{ margin: 0, opacity: 0.85 }}>
            YOUR CAMPUS, YOUR STORIES
          </p>
          <h1 style={{ fontSize: "32px", margin: "10px 0" }}>
            🎓 Campus Moments
          </h1>
          <p style={{ margin: 0 }}>
            Discover what's happening around your campus.
          </p>
        </header>

        <section style={{
          background: "white",
          padding: "22px",
          borderRadius: "18px",
          marginBottom: "22px",
          textAlign: "center"
        }}>
          <p style={{ margin: 0, color: "#777" }}>
            COMMUNITY APPRECIATION SCORE
          </p>

          <h1 style={{
            fontSize: "54px",
            margin: "10px",
            color: "#7654c8"
          }}>
            {likes} 💜
          </h1>

          <button onClick={addThreeLikes} style={buttonStyle}>
            🚀 +3 Batch Likes
          </button>

          <button onClick={resetScore} style={{
            ...buttonStyle,
            background: "#eeeaf7",
            color: "#5941a9",
            marginLeft: "8px"
          }}>
            ↻ Reset
          </button>

          <p style={{ fontSize: "12px", color: "#888" }}>
            Three quick state updates using functional updaters!
          </p>
        </section>

        <section style={{
          background: "white",
          padding: "20px",
          borderRadius: "18px",
          marginBottom: "22px"
        }}>
          <h2>✍️ Share a Campus Moment</h2>

          <input
            value={newTitle}
            onChange={e => setNewTitle(e.target.value)}
            placeholder="What's happening on campus?"
            style={{
              width: "100%",
              padding: "13px",
              boxSizing: "border-box",
              border: "1px solid #ddd",
              borderRadius: "10px",
              marginBottom: "12px"
            }}
          />

          <button onClick={addActivity} style={buttonStyle}>
            + Post Activity
          </button>
        </section>

        <h2>📡 Campus Activity Feed</h2>

        {activities.map(activity => (
          <article key={activity.id} style={{
            background: "white",
            padding: "20px",
            borderRadius: "16px",
            marginBottom: "14px",
            borderLeft: "5px solid #9675dc"
          }}>
            <p style={{ color: "#7654c8", fontSize: "13px" }}>
              {activity.category}
            </p>

            <h3>{activity.title}</h3>

            <p style={{ color: "#888", fontSize: "13px" }}>
              Posted by {activity.author}
            </p>

            <button
              onClick={() => likeActivity(activity.id)}
              style={{
                ...buttonStyle,
                background: "#f0eaff",
                color: "#5941a9"
              }}
            >
              💜 Like · {activity.likes}
            </button>
          </article>
        ))}

        <p style={{
          textAlign: "center",
          color: "#888",
          padding: "15px"
        }}>
          Made with 💜 for campus life
        </p>

      </div>
    </div>
  );
};

const buttonStyle: React.CSSProperties = {
  background: "#7654c8",
  color: "white",
  border: "none",
  borderRadius: "10px",
  padding: "12px 18px",
  cursor: "pointer",
  fontWeight: "bold"
};