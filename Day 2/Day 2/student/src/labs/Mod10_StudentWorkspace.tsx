import React, { useEffect, useState } from "react";

interface Task {
  id: number;
  title: string;
  description: string;
  priority: "HIGH" | "MEDIUM" | "LOW";
  completed: boolean;
}

type Filter = "ALL" | "ACTIVE" | "COMPLETED";

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Complete React Day 2 Labs",
    description: "Finish all React practical assignments",
    priority: "HIGH",
    completed: true
  },
  {
    id: 2,
    title: "Prepare College Presentation",
    description: "Complete slides and practice explanation",
    priority: "MEDIUM",
    completed: false
  },
  {
    id: 3,
    title: "Revise Programming Concepts",
    description: "Study React hooks, props and components",
    priority: "LOW",
    completed: false
  }
];

const STORAGE_KEY = "taskflow_student_tasks";

export function Mod10_StudentWorkspace() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) as Task[] : initialTasks;
    } catch {
      return initialTasks;
    }
  });

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Task["priority"]>("MEDIUM");
  const [filter, setFilter] = useState<Filter>("ALL");
  const [error, setError] = useState("");

  // Save tasks to LocalStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  // Add new task
  const addTask = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (title.trim().length < 3) {
      setError("Task title must contain at least 3 characters.");
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      priority,
      completed: false
    };

    setTasks(prev => [newTask, ...prev]);

    setTitle("");
    setDescription("");
    setPriority("MEDIUM");
    setError("");
  };

  // Toggle task completion
  const toggleTask = (id: number) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Delete task
  const deleteTask = (
    e: React.MouseEvent<HTMLButtonElement>,
    id: number
  ) => {
    e.stopPropagation();

    setTasks(prev => prev.filter(task => task.id !== id));
  };

  // Reset demo data
  const resetTasks = () => {
    setTasks(initialTasks);
    setFilter("ALL");
  };

  // Filter tasks
  const filteredTasks = tasks.filter(task => {
    if (filter === "ACTIVE") return !task.completed;
    if (filter === "COMPLETED") return task.completed;
    return true;
  });

  const completedCount = tasks.filter(task => task.completed).length;
  const activeCount = tasks.length - completedCount;

  const progress =
    tasks.length === 0
      ? 0
      : Math.round((completedCount / tasks.length) * 100);

  const priorityColor = (value: Task["priority"]) => {
    if (value === "HIGH") return "#ef4444";
    if (value === "MEDIUM") return "#f59e0b";
    return "#22c55e";
  };

  return (
    <div style={styles.app}>

      {/* Header */}
      <header style={styles.header}>
        <div>
          <h1 style={styles.logo}>✦ TaskFlow</h1>
          <p style={styles.subtitle}>
            Your goals. Your progress. Your success.
          </p>
        </div>

        <div style={styles.profile}>
          🎓 Student Workspace
        </div>
      </header>

      <main style={styles.container}>

        {/* Welcome Section */}
        <section style={styles.welcome}>
          <div>
            <p style={styles.welcomeSmall}>YOUR PERSONAL DASHBOARD</p>
            <h2>Stay Focused. Get Things Done. 🚀</h2>
            <p>Organize your college work and achieve your daily goals.</p>
          </div>
          <div style={{ fontSize: "65px" }}>📚</div>
        </section>

        {/* Statistics */}
        <section style={styles.stats}>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>📋</span>
            <p>Total Tasks</p>
            <h2>{tasks.length}</h2>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>⏳</span>
            <p>Active Tasks</p>
            <h2>{activeCount}</h2>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>✅</span>
            <p>Completed</p>
            <h2>{completedCount}</h2>
          </div>

          <div style={styles.statCard}>
            <span style={styles.statIcon}>🏆</span>
            <p>Progress</p>
            <h2>{progress}%</h2>
          </div>

        </section>

        {/* Progress */}
        <section style={styles.progressCard}>
          <div style={styles.progressHeader}>
            <h3>🎯 Your Productivity</h3>
            <strong>{progress}% Completed</strong>
          </div>

          <div style={styles.progressBackground}>
            <div style={{
              ...styles.progressFill,
              width: `${progress}%`
            }} />
          </div>

          <p style={styles.muted}>
            Completed {completedCount} of {tasks.length} tasks
          </p>
        </section>

        {/* Add Task */}
        <section style={styles.formCard}>
          <h2>＋ Create a New Task</h2>
          <p style={styles.muted}>
            Add your next goal to your productivity list.
          </p>

          <form onSubmit={addTask}>

            <label style={styles.label}>Task Title</label>

            <input
              style={styles.input}
              value={title}
              onChange={e => {
                setTitle(e.target.value);
                setError("");
              }}
              placeholder="e.g. Complete React Assignment"
            />

            <label style={styles.label}>Description</label>

            <input
              style={styles.input}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="Enter task details..."
            />

            <label style={styles.label}>Priority Level</label>

            <select
              style={styles.input}
              value={priority}
              onChange={e =>
                setPriority(e.target.value as Task["priority"])
              }
            >
              <option value="HIGH">🔴 HIGH</option>
              <option value="MEDIUM">🟡 MEDIUM</option>
              <option value="LOW">🟢 LOW</option>
            </select>

            {error && (
              <p style={styles.error}>⚠️ {error}</p>
            )}

            <button type="submit" style={styles.addButton}>
              ＋ Add Task
            </button>

          </form>
        </section>

        {/* Task List */}
        <section style={styles.taskCard}>

          <div style={styles.taskHeader}>
            <div>
              <h2>My Tasks</h2>
              <p style={styles.muted}>Manage your daily activities</p>
            </div>

            <button onClick={resetTasks} style={styles.resetButton}>
              🔄 Reset Demo Data
            </button>
          </div>

          {/* Filters */}
          <div style={styles.filters}>
            {(["ALL", "ACTIVE", "COMPLETED"] as Filter[]).map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                style={{
                  ...styles.filterButton,
                  background: filter === tab ? "#6d28d9" : "#f1f5f9",
                  color: filter === tab ? "white" : "#475569"
                }}
              >
                {tab}
                {" "}
                ({tab === "ALL"
                  ? tasks.length
                  : tab === "ACTIVE"
                    ? activeCount
                    : completedCount})
              </button>
            ))}
          </div>

          {/* Task Items */}
          <div style={styles.taskList}>

            {filteredTasks.length === 0 ? (
              <div style={styles.empty}>
                <div style={{ fontSize: "45px" }}>🌟</div>
                <h3>No tasks found!</h3>
                <p>Add a new task or change your filter.</p>
              </div>
            ) : (
              filteredTasks.map(task => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  style={{
                    ...styles.taskItem,
                    opacity: task.completed ? 0.7 : 1
                  }}
                >

                  <div style={styles.taskLeft}>

                    <div style={{
                      ...styles.checkCircle,
                      background: task.completed ? "#16a34a" : "white",
                      color: task.completed ? "white" : "#64748b"
                    }}>
                      {task.completed ? "✓" : ""}
                    </div>

                    <div>
                      <h3 style={{
                        ...styles.taskTitle,
                        textDecoration: task.completed
                          ? "line-through"
                          : "none",
                        color: task.completed ? "#94a3b8" : "#1e293b"
                      }}>
                        {task.title}
                      </h3>

                      <p style={styles.taskDescription}>
                        {task.description || "No description provided"}
                      </p>

                      <span style={{
                        ...styles.priority,
                        background: priorityColor(task.priority)
                      }}>
                        {task.priority}
                      </span>

                      <span style={styles.status}>
                        {task.completed ? "Completed" : "In Progress"}
                      </span>
                    </div>

                  </div>

                  <button
                    onClick={e => deleteTask(e, task.id)}
                    style={styles.deleteButton}
                    title="Delete task"
                  >
                    🗑 Delete
                  </button>

                </div>
              ))
            )}

          </div>
        </section>

        {/* Local Storage Status */}
        <div style={styles.storage}>
          💾 AUTO-SAVED TO LOCALSTORAGE
          <span> • Refresh the page to test persistence!</span>
        </div>

      </main>

      <footer style={styles.footer}>
        <h3>✦ TaskFlow</h3>
        <p>Built with React Hooks, Props, Events and LocalStorage</p>
        <p>© 2026 Student Productivity Dashboard</p>
      </footer>

    </div>
  );
}

// CSS Styles
const styles: Record<string, React.CSSProperties> = {

  app: {
    minHeight: "100vh",
    background: "#f5f3ff",
    fontFamily: "Arial, sans-serif",
    color: "#1e293b"
  },

  header: {
    background: "#171334",
    color: "white",
    padding: "20px 6%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px"
  },

  logo: {
    margin: 0,
    color: "#c4b5fd",
    fontSize: "29px"
  },

  subtitle: {
    margin: "5px 0",
    color: "#cbd5e1",
    fontSize: "13px"
  },

  profile: {
    background: "#312e81",
    padding: "12px 18px",
    borderRadius: "25px",
    fontSize: "13px"
  },

  container: {
    maxWidth: "1050px",
    margin: "auto",
    padding: "30px 18px"
  },

  welcome: {
    background: "linear-gradient(120deg,#4c1d95,#6d28d9,#2563eb)",
    color: "white",
    padding: "30px",
    borderRadius: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "15px",
    boxShadow: "0 10px 25px #6d28d933"
  },

  welcomeSmall: {
    fontSize: "11px",
    letterSpacing: "2px",
    color: "#ddd6fe"
  },

  stats: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
    gap: "15px",
    margin: "25px 0"
  },

  statCard: {
    background: "white",
    padding: "20px",
    borderRadius: "15px",
    boxShadow: "0 3px 12px #00000008"
  },

  statIcon: {
    fontSize: "25px"
  },

  progressCard: {
    background: "white",
    padding: "23px",
    borderRadius: "15px",
    marginBottom: "22px"
  },

  progressHeader: {
    display: "flex",
    justifyContent: "space-between",
    flexWrap: "wrap",
    gap: "10px"
  },

  progressBackground: {
    height: "12px",
    background: "#e2e8f0",
    borderRadius: "20px",
    overflow: "hidden",
    marginTop: "15px"
  },

  progressFill: {
    height: "100%",
    background: "linear-gradient(90deg,#7c3aed,#2563eb)",
    borderRadius: "20px",
    transition: "width 0.3s"
  },

  muted: {
    color: "#64748b",
    fontSize: "13px"
  },

  formCard: {
    background: "white",
    padding: "25px",
    borderRadius: "16px",
    marginBottom: "22px"
  },

  label: {
    display: "block",
    fontWeight: "bold",
    fontSize: "13px",
    marginTop: "17px",
    marginBottom: "7px"
  },

  input: {
    width: "100%",
    padding: "13px",
    border: "1px solid #cbd5e1",
    borderRadius: "9px",
    boxSizing: "border-box",
    fontSize: "14px",
    background: "#fafaff"
  },

  error: {
    color: "#dc2626",
    fontSize: "13px"
  },

  addButton: {
    width: "100%",
    padding: "14px",
    marginTop: "20px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(90deg,#6d28d9,#4f46e5)",
    color: "white",
    fontWeight: "bold",
    fontSize: "15px",
    cursor: "pointer"
  },

  taskCard: {
    background: "white",
    padding: "25px",
    borderRadius: "16px"
  },

  taskHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    flexWrap: "wrap",
    gap: "12px"
  },

  resetButton: {
    background: "#ede9fe",
    color: "#6d28d9",
    border: "none",
    borderRadius: "8px",
    padding: "11px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  filters: {
    display: "flex",
    gap: "9px",
    flexWrap: "wrap",
    margin: "22px 0"
  },

  filterButton: {
    border: "none",
    padding: "11px 18px",
    borderRadius: "9px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  taskList: {
    display: "grid",
    gap: "12px"
  },

  taskItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "12px",
    padding: "17px",
    border: "1px solid #e2e8f0",
    borderRadius: "12px",
    cursor: "pointer",
    flexWrap: "wrap",
    transition: "0.2s"
  },

  taskLeft: {
    display: "flex",
    alignItems: "center",
    gap: "13px",
    flex: 1
  },

  checkCircle: {
    width: "25px",
    height: "25px",
    minWidth: "25px",
    border: "2px solid #a78bfa",
    borderRadius: "50%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontWeight: "bold"
  },

  taskTitle: {
    margin: "0 0 6px",
    fontSize: "15px"
  },

  taskDescription: {
    margin: "0 0 10px",
    fontSize: "12px",
    color: "#64748b"
  },

  priority: {
    color: "white",
    padding: "4px 8px",
    borderRadius: "5px",
    fontSize: "10px",
    fontWeight: "bold",
    marginRight: "9px"
  },

  status: {
    color: "#64748b",
    fontSize: "11px"
  },

  deleteButton: {
    border: "none",
    background: "#fee2e2",
    color: "#dc2626",
    borderRadius: "8px",
    padding: "10px",
    cursor: "pointer",
    fontWeight: "bold"
  },

  empty: {
    textAlign: "center",
    padding: "35px",
    color: "#64748b"
  },

  storage: {
    marginTop: "20px",
    background: "#dcfce7",
    color: "#166534",
    padding: "15px",
    borderRadius: "10px",
    textAlign: "center",
    fontSize: "12px",
    fontWeight: "bold"
  },

  footer: {
    background: "#171334",
    color: "#cbd5e1",
    textAlign: "center",
    padding: "25px",
    fontSize: "12px"
  }
};

export default Mod10_StudentWorkspace;