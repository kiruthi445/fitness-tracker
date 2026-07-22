import React from "react";
import { deleteWorkout } from "../api";

function WorkoutHistory({ workouts = [], setWorkouts }) {
  const handleDelete = async (id) => {
    try {
      await deleteWorkout(id);
      setWorkouts(workouts.filter(w => (w._id || w.id) !== id));
    } catch {
      alert("Failed to delete workout.");
    }
  };

  const getCategoryColor = (exercise) => {
    const colors = {
      Running: "#3498db", Jumping: "#e67e22", Cycling: "#2ecc71",
      "Strength Training": "#9b59b6", Yoga: "#1abc9c", Swimming: "#2980b9",
      HIIT: "#e74c3c", Core: "#f39c12", Sports: "#27ae60", "Other Cardio": "#8e44ad"
    };
    return colors[exercise] || "#95a5a6";
  };

  return (
    <div style={{ maxWidth: "800px", margin: "50px auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#16a085" }}>Workout History</h2>

      {workouts.length === 0 && <p style={{ textAlign: "center", color: "#555" }}>No workouts added yet.</p>}

      <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "15px" }}>
        {workouts.map((workout) => {
          const id = workout._id || workout.id;
          return (
            <li key={id}
              style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderRadius: "15px", padding: "18px 22px", backgroundColor: getCategoryColor(workout.exercise), boxShadow: "0 6px 15px rgba(0,0,0,0.2)", transition: "transform 0.3s, box-shadow 0.3s" }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-5px)"; e.currentTarget.style.boxShadow = "0 12px 25px rgba(0,0,0,0.3)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.2)"; }}
            >
              <div>
                <div><strong>Exercise:</strong> {workout.exercise}</div>
                <div><strong>Sub Type:</strong> {workout.subType}</div>
                <div><strong>Duration:</strong> {workout.duration} min</div>
                {workout.date && <div><strong>Date:</strong> {new Date(workout.date).toLocaleDateString()}</div>}
              </div>
              <button onClick={() => handleDelete(id)}
                style={{ backgroundColor: "#c0392b", color: "#fff", border: "none", borderRadius: "8px", padding: "8px 12px", cursor: "pointer", fontWeight: "bold" }}>
                Delete
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default WorkoutHistory;
