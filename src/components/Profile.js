import React, { useState, useEffect } from "react";
import { Line } from "react-chartjs-2";
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from "chart.js";
import { fetchBMI, createBMI, deleteBMI } from "../api";

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

function Profile() {
  const [bmiRecords, setBmiRecords] = useState([]);
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchBMI()
      .then(data => { if (Array.isArray(data)) setBmiRecords(data); })
      .catch(() => {});
  }, []);

  const getBMIDescription = (bmi) => {
    if (bmi < 18.5) return "Underweight";
    if (bmi < 24.9) return "Normal";
    if (bmi < 29.9) return "Overweight";
    return "Obese";
  };

  const calculateBMI = async (e) => {
    e.preventDefault();
    if (!weight || !height) return;
    const heightInMeters = height / 100;
    const bmiValue = parseFloat((weight / (heightInMeters * heightInMeters)).toFixed(2));
    const description = getBMIDescription(bmiValue);

    setLoading(true);
    try {
      const saved = await createBMI({ weight: Number(weight), height: Number(height), bmi: bmiValue, description });
      if (saved._id) {
        setBmiRecords(prev => [...prev, saved]);
        setWeight(""); setHeight("");
      }
    } catch {
      alert("Could not connect to server.");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteBMI = async (id) => {
    try {
      await deleteBMI(id);
      setBmiRecords(prev => prev.filter(r => (r._id || r.id) !== id));
    } catch {
      alert("Failed to delete record.");
    }
  };

  const getCardColor = (description) => {
    const colors = { Underweight: "rgba(52,152,219,0.3)", Normal: "rgba(46,204,113,0.3)", Overweight: "rgba(241,196,15,0.3)", Obese: "rgba(231,76,60,0.3)" };
    return colors[description] || "rgba(255,255,255,0.9)";
  };

  const chartData = {
    labels: bmiRecords.map((_, i) => `Entry ${i + 1}`),
    datasets: [{
      label: "BMI", data: bmiRecords.map(r => r.bmi),
      fill: false, borderColor: "#e74c3c", backgroundColor: "#e74c3c",
      pointBackgroundColor: "#f1c40f", pointBorderColor: "#2c3e50",
      borderWidth: 3, pointRadius: 6, tension: 0.4,
    }],
  };

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { display: true, labels: { color: "#2c3e50", font: { size: 14, weight: "bold" } } },
      title: { display: true, text: "BMI Trend", color: "#16a085", font: { size: 20, weight: "bold" } },
    },
    scales: {
      y: { title: { display: true, text: "BMI Value", color: "#34495e", font: { size: 14 } } },
      x: { title: { display: true, text: "Entries", color: "#34495e", font: { size: 14 } } },
    },
  };

  return (
    <div style={{ maxWidth: "800px", margin: "50px auto", padding: "20px", borderRadius: "15px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px", color: "#f39c12", textShadow: "1px 1px 2px #555" }}>
        Profile - BMI Tracker
      </h2>

      <form onSubmit={calculateBMI} style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "30px", alignItems: "center" }}>
        <div style={{ display: "flex", gap: "10px" }}>
          <input type="number" placeholder="Weight (kg)" value={weight} onChange={(e) => setWeight(e.target.value)} required
            style={{ width: "120px", padding: "6px 10px", borderRadius: "8px", border: "2px solid #3498db", textAlign: "center", fontSize: "14px" }} />
          <input type="number" placeholder="Height (cm)" value={height} onChange={(e) => setHeight(e.target.value)} required
            style={{ width: "120px", padding: "6px 10px", borderRadius: "8px", border: "2px solid #9b59b6", textAlign: "center", fontSize: "14px" }} />
        </div>
        <button type="submit" disabled={loading}
          style={{ padding: "8px 18px", backgroundColor: "#16a085", color: "white", border: "none", borderRadius: "8px", cursor: "pointer", fontSize: "14px", fontWeight: "bold" }}>
          {loading ? "Saving..." : "Add BMI"}
        </button>
      </form>

      <h3 style={{ textAlign: "center", marginBottom: "15px", color: "#8e44ad" }}>BMI History</h3>

      {bmiRecords.length === 0 ? (
        <p style={{ textAlign: "center", color: "#555" }}>No BMI records added yet.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
          {bmiRecords.map(record => {
            const id = record._id || record.id;
            return (
              <li key={id} style={{ backgroundColor: getCardColor(record.description), border: "2px solid rgba(0,0,0,0.1)", padding: "10px", borderRadius: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <strong>BMI:</strong> {record.bmi} ({record.description})<br />
                  <strong>Weight:</strong> {record.weight} kg, <strong>Height:</strong> {record.height} cm
                </div>
                <button onClick={() => handleDeleteBMI(id)}
                  style={{ background: "#e74c3c", color: "white", border: "none", padding: "6px 12px", borderRadius: "6px", cursor: "pointer" }}>
                  Delete
                </button>
              </li>
            );
          })}
        </ul>
      )}

      {bmiRecords.length > 0 && (
        <div style={{ marginTop: "40px", border: "3px solid #1abc9c", borderRadius: "15px", padding: "25px", boxShadow: "0 0 20px rgba(26,188,156,0.4)", backgroundColor: "white" }}>
          <Line data={chartData} options={chartOptions} />
        </div>
      )}
    </div>
  );
}

export default Profile;
