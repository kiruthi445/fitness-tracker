import React, { useState } from "react";
import { createWorkout, deleteWorkout } from "../api";

const exerciseOptions = {
  Running: ['Jogging', 'Marathon', 'Sprint', 'Treadmill Running'],
  Jumping: ['Skipping', 'High Jump', 'Long Jump', 'Box Jump'],
  Cycling: ['Road Cycling', 'Mountain Biking', 'Stationary Bike'],
  'Strength Training': ['Bench Press', 'Squats', 'Deadlift', 'Bicep Curls', 'Tricep Extensions'],
  Yoga: ['Hatha', 'Vinyasa', 'Ashtanga', 'Bikram'],
  Swimming: ['Freestyle', 'Breaststroke', 'Backstroke', 'Butterfly'],
  HIIT: ['Burpees', 'Mountain Climbers', 'Jump Squats', 'Push-ups'],
  Core: ['Crunches', 'Planks', 'Russian Twists', 'Leg Raises'],
  Sports: ['Football Drills', 'Basketball Drills', 'Tennis Practice', 'Badminton'],
  'Other Cardio': ['Rowing', 'Stair Climbing', 'Elliptical']
};

function AddWorkoutPage({ workouts = [], setWorkouts }) {
  const [exercise, setExercise] = useState("");
  const [subType, setSubType] = useState("");
  const [duration, setDuration] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const addWorkout = async (e) => {
    e.preventDefault();
    if (!exercise || !subType || !duration) return;
    setLoading(true);
    setError("");
    try {
      const saved = await createWorkout({ exercise, subType, category: exercise, duration: Number(duration) });
      if (saved._id) {
        setWorkouts([saved, ...workouts]);
        setExercise(""); setSubType(""); setDuration("");
      } else {
        setError(saved.message || "Failed to save workout.");
      }
    } catch {
      setError("Could not connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteWorkout(id);
      setWorkouts(workouts.filter(w => (w._id || w.id) !== id));
    } catch {
      alert("Failed to delete workout.");
    }
  };

  const showInfo = (w) => {
    const date = w.date ? new Date(w.date).toLocaleDateString() : 'N/A';
    alert(`Exercise: ${w.exercise}\nSub-Type: ${w.subType}\nDuration: ${w.duration} mins\nDate: ${date}`);
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#f39c12" }}>Add Workout</h2>
      {error && <p style={{ color: "red", textAlign: "center" }}>{error}</p>}
      <form onSubmit={addWorkout} style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "30px", alignItems: "center" }}>
        <select value={exercise} onChange={(e) => { setExercise(e.target.value); setSubType(""); }}
          style={{ padding: "8px", borderRadius: "8px", border: "2px solid #3498db", fontSize: "14px" }}>
          <option value="">Select Exercise</option>
          {Object.keys(exerciseOptions).map((ex, idx) => <option key={idx} value={ex}>{ex}</option>)}
        </select>
        <select value={subType} onChange={(e) => setSubType(e.target.value)} disabled={!exercise}
          style={{ padding: "8px", borderRadius: "8px", border: "2px solid #9b59b6", fontSize: "14px" }}>
          <option value="">Select Sub-Type</option>
          {exercise && exerciseOptions[exercise].map((sub, idx) => <option key={idx} value={sub}>{sub}</option>)}
        </select>
        <input type="number" placeholder="Duration (minutes)" value={duration} onChange={(e) => setDuration(e.target.value)}
          style={{ width: "150px", padding: "6px 10px", borderRadius: "8px", border: "2px solid #16a085", textAlign: "center", fontSize: "14px" }} />
        <button type="submit" disabled={loading}
          style={{ padding: "8px 18px", backgroundColor: "#16a085", color: "white", borderRadius: "8px", fontWeight: "bold", cursor: "pointer", fontSize: "14px" }}>
          {loading ? "Saving..." : "Add Workout"}
        </button>
      </form>
      <h3 style={{ textAlign: "center", marginBottom: "15px", color: "#8e44ad" }}>Workout History</h3>
      {workouts.length === 0 && <p style={{ textAlign: "center", color: "#555" }}>No workouts added yet.</p>}
      <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "15px" }}>
        {workouts.map(w => {
          const id = w._id || w.id;
          return (
            <li key={id} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "15px", borderRadius: "15px", backgroundColor: "#ecf0f1", boxShadow: "0 6px 15px rgba(0,0,0,0.2)" }}>
              <div><strong>{w.exercise}</strong> - {w.subType} | Duration: {w.duration} mins</div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={() => showInfo(w)} style={{ padding: "6px 10px", borderRadius: "8px", backgroundColor: "#3498db", color: "#fff", fontWeight: "bold", cursor: "pointer" }}>Show Info</button>
                <button onClick={() => handleDelete(id)} style={{ padding: "6px 10px", borderRadius: "8px", backgroundColor: "#e74c3c", color: "#fff", fontWeight: "bold", cursor: "pointer" }}>Delete</button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default AddWorkoutPage;
