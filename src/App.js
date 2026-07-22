import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import AddWorkoutPage from "./components/AddWorkoutPage";
import WorkoutHistory from "./components/WorkoutHistory";
import Statistics from "./components/Statistics";
import Profile from "./components/Profile";
import ProtectedRoute from "./components/ProtectedRoute";
import { fetchWorkouts } from "./api";
import './App.css';

function App() {
  const [workouts, setWorkouts] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) return;
    fetchWorkouts()
      .then(data => { if (Array.isArray(data)) setWorkouts(data); })
      .catch(() => {});
  }, []);

  const protectedPage = (Component, extraProps = {}) => (
    <ProtectedRoute>
      <Navbar />
      <Component workouts={workouts} setWorkouts={setWorkouts} {...extraProps} />
    </ProtectedRoute>
  );

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login setWorkouts={setWorkouts} />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={protectedPage(Dashboard)} />
        <Route path="/add-workout" element={protectedPage(AddWorkoutPage)} />
        <Route path="/history" element={protectedPage(WorkoutHistory)} />
        <Route path="/statistics" element={protectedPage(Statistics)} />
        <Route path="/profile" element={protectedPage(Profile)} />
      </Routes>
    </Router>
  );
}

export default App;
