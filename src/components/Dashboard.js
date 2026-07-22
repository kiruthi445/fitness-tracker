import React from "react";

function Dashboard({ workouts = [] }) {
  let user = { name: "User", email: "example@mail.com" };
  try {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser && savedUser.name) user = savedUser;
  } catch {}

  const totalWorkouts = workouts.length;
  const totalMinutes = workouts.reduce((sum, w) => sum + Number(w.duration || 0), 0);

  const categoryCount = workouts.reduce((acc, w) => {
    acc[w.exercise] = (acc[w.exercise] || 0) + 1;
    return acc;
  }, {});

  // Compare date portion only — DB returns ISO strings like "2026-03-23T..."
  const today = new Date().toISOString().split("T")[0];
  const todaysWorkouts = workouts.filter(w => {
    const d = w.date ? new Date(w.date).toISOString().split("T")[0] : null;
    return d === today;
  }).length;

  const monthlyGoal = 20;
  const progressPercent = Math.min((totalWorkouts / monthlyGoal) * 100, 100);

  return (
    <div style={{ padding: "25px", fontFamily: "Arial, sans-serif", minHeight: "100vh" }}>
      <style>{`
        .db-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 25px; }
        .db-card {
          background: white; padding: 25px; border-radius: 14px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1); transition: transform 0.2s ease;
        }
        .db-card:hover { transform: translateY(-5px); }
        .progress-bar { height: 12px; background: #ecf0f1; border-radius: 6px; overflow: hidden; margin-top: 8px; }
        .progress-fill { height: 100%; background: #2980b9; border-radius: 6px; transition: width 0.4s ease; }
        @media (max-width: 768px) { .db-grid { grid-template-columns: 1fr; } }
      `}</style>

      <h1 style={{ textAlign: "center", marginBottom: "40px", fontSize: "32px", fontWeight: "bold", color: "#333" }}>
        Dashboard Overview
      </h1>

      {/* Row 1 */}
      <div className="db-grid">
        {/* Profile Summary */}
        <div className="db-card" style={{ borderLeft: "6px solid #4c8bf5" }}>
          <h2 style={{ fontSize: "20px", marginBottom: "15px" }}>Profile Summary</h2>
          <div style={{ width: "70px", height: "70px", borderRadius: "50%", background: "#4c8bf5", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontSize: "26px", fontWeight: "bold", marginBottom: "12px" }}>
            {user.name[0].toUpperCase()}
          </div>
          <p style={{ margin: "4px 0" }}><strong>Name:</strong> {user.name}</p>
          <p style={{ margin: "4px 0" }}><strong>Email:</strong> {user.email}</p>
        </div>

        {/* Workout Summary */}
        <div className="db-card" style={{ borderLeft: "6px solid #2ecc71" }}>
          <h2 style={{ fontSize: "20px", marginBottom: "12px" }}>🏋️ Workout Summary</h2>
          <p style={{ margin: "6px 0" }}><strong>Total Workouts:</strong> {totalWorkouts}</p>
          <p style={{ margin: "6px 0" }}><strong>Total Minutes:</strong> {totalMinutes} mins</p>
          <p style={{ margin: "6px 0" }}><strong>Today's Workouts:</strong> {todaysWorkouts}</p>
        </div>

        {/* Statistics Summary */}
        <div className="db-card" style={{ borderLeft: "6px solid #f39c12" }}>
          <h2 style={{ fontSize: "20px", marginBottom: "12px" }}>📊 Exercise Breakdown</h2>
          {Object.keys(categoryCount).length === 0 ? (
            <p style={{ color: "#888" }}>No exercise data yet.</p>
          ) : (
            <ul style={{ paddingLeft: "16px", margin: 0 }}>
              {Object.entries(categoryCount).map(([cat, count]) => (
                <li key={cat}><strong>{cat}:</strong> {count}x</li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <br />

      {/* Row 2 */}
      <div className="db-grid">
        {/* Monthly Goal */}
        <div className="db-card" style={{ borderLeft: "6px solid #2980b9" }}>
          <h2 style={{ fontSize: "20px", marginBottom: "8px" }}>📅 Monthly Goal</h2>
          <p style={{ margin: "4px 0" }}>{totalWorkouts} / {monthlyGoal} workouts</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
          </div>
          <p style={{ marginTop: "6px", fontSize: "13px", color: "#666" }}>
            {progressPercent >= 100 ? "🎉 Goal reached!" : `${Math.round(progressPercent)}% complete`}
          </p>
        </div>

        {/* Recent Activity */}
        <div className="db-card" style={{ borderLeft: "6px solid #9b59b6" }}>
          <h2 style={{ fontSize: "20px", marginBottom: "12px" }}>🕐 Recent Activity</h2>
          {workouts.length === 0 ? (
            <p style={{ color: "#888" }}>No workouts yet.</p>
          ) : (
            <ul style={{ paddingLeft: "16px", margin: 0 }}>
              {workouts.slice(0, 4).map((w, i) => (
                <li key={i} style={{ marginBottom: "4px" }}>
                  {w.exercise} — {w.duration} mins
                  <span style={{ fontSize: "12px", color: "#999", marginLeft: "6px" }}>
                    {w.date ? new Date(w.date).toLocaleDateString() : ""}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Quick Stats */}
        <div className="db-card" style={{ borderLeft: "6px solid #1abc9c" }}>
          <h2 style={{ fontSize: "20px", marginBottom: "12px" }}>⚡ Quick Stats</h2>
          <p style={{ margin: "6px 0" }}>
            <strong>Avg Duration:</strong>{" "}
            {totalWorkouts > 0 ? Math.round(totalMinutes / totalWorkouts) : 0} mins/session
          </p>
          <p style={{ margin: "6px 0" }}>
            <strong>Categories Used:</strong> {Object.keys(categoryCount).length}
          </p>
          <p style={{ margin: "6px 0" }}>
            <strong>Today's Sessions:</strong> {todaysWorkouts}
          </p>
        </div>
      </div>

      <br />
    </div>
  );
}

export default Dashboard;
