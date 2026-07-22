import React from "react";
import { Bar } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const categoryColors = {
  Running: "rgba(255,99,132,0.7)",
  Jumping: "rgba(54,162,235,0.7)",
  Cycling: "rgba(255,206,86,0.7)",
  "Strength Training": "rgba(75,192,192,0.7)",
  Yoga: "rgba(153,102,255,0.7)",
  Swimming: "rgba(255,159,64,0.7)",
  HIIT: "rgba(0,128,128,0.7)",
  Core: "rgba(128,0,128,0.7)",
  Sports: "rgba(0,0,255,0.7)",
  "Other Cardio": "rgba(0,200,150,0.7)",
};

const borderColors = Object.fromEntries(
  Object.entries(categoryColors).map(([k, v]) => [k, v.replace("0.7", "1")])
);

function Statistics({ workouts = [] }) {
  if (!Array.isArray(workouts) || workouts.length === 0) {
    return (
      <div style={{ textAlign: "center", marginTop: "80px" }}>
        <h2 style={{ color: "#555" }}>No workout data available yet.</h2>
        <p style={{ color: "#888" }}>Add some workouts to see your statistics.</p>
      </div>
    );
  }

  // Aggregate by exercise category for a cleaner chart
  const aggregated = workouts.reduce((acc, w) => {
    const key = w.exercise || "Unknown";
    acc[key] = (acc[key] || 0) + Number(w.duration || 0);
    return acc;
  }, {});

  const labels = Object.keys(aggregated);
  const durations = Object.values(aggregated);
  const bgColors = labels.map(l => categoryColors[l] || "rgba(180,180,180,0.7)");
  const bdColors = labels.map(l => borderColors[l] || "rgba(180,180,180,1)");

  const data = {
    labels,
    datasets: [{
      label: "Total Duration (mins)",
      data: durations,
      backgroundColor: bgColors,
      borderColor: bdColors,
      borderWidth: 2,
      borderRadius: 6,
    }],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: "Total Minutes per Exercise Category", font: { size: 16 }, color: "#333" },
    },
    scales: {
      y: { beginAtZero: true, title: { display: true, text: "Minutes" } },
      x: { title: { display: true, text: "Exercise" } },
    },
  };

  const totalMinutes = workouts.reduce((s, w) => s + Number(w.duration || 0), 0);
  const avgDuration = Math.round(totalMinutes / workouts.length);

  return (
    <div style={{ maxWidth: "800px", margin: "40px auto", padding: "20px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "24px", color: "#333" }}>Workout Statistics</h2>

      {/* Summary row */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "16px", marginBottom: "30px" }}>
        {[
          { label: "Total Sessions", value: workouts.length },
          { label: "Total Minutes", value: `${totalMinutes} mins` },
          { label: "Avg per Session", value: `${avgDuration} mins` },
        ].map(({ label, value }) => (
          <div key={label} style={{ background: "white", borderRadius: "12px", padding: "16px", textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
            <div style={{ fontSize: "22px", fontWeight: "bold", color: "#2980b9" }}>{value}</div>
            <div style={{ fontSize: "13px", color: "#666", marginTop: "4px" }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ background: "white", borderRadius: "14px", padding: "24px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", border: "2px solid #1abc9c" }}>
        <Bar data={data} options={options} />
      </div>

      {/* Legend */}
      <div style={{ marginTop: "24px", padding: "20px", background: "white", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}>
        <h3 style={{ textAlign: "center", marginBottom: "14px", color: "#555" }}>Category Legend</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: "10px" }}>
          {Object.keys(categoryColors).map(cat => (
            <div key={cat} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <div style={{ width: "16px", height: "16px", borderRadius: "3px", backgroundColor: categoryColors[cat], flexShrink: 0 }} />
              <span style={{ fontSize: "14px" }}>{cat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Statistics;
