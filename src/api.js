const BASE_URL = 'http://localhost:5000/api';

function getToken() {
  return localStorage.getItem('token');
}

function authHeaders() {
  return { 'Content-Type': 'application/json', Authorization: `Bearer ${getToken()}` };
}

// Auth
export async function apiSignup(name, email, password) {
  const res = await fetch(`${BASE_URL}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password }),
  });
  return res.json();
}

export async function apiLogin(email, password) {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  return res.json();
}

// Workouts
export async function fetchWorkouts() {
  const res = await fetch(`${BASE_URL}/workouts`, { headers: authHeaders() });
  return res.json();
}

export async function createWorkout(data) {
  const res = await fetch(`${BASE_URL}/workouts`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteWorkout(id) {
  const res = await fetch(`${BASE_URL}/workouts/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  return res.json();
}

// BMI
export async function fetchBMI() {
  const res = await fetch(`${BASE_URL}/bmi`, { headers: authHeaders() });
  return res.json();
}

export async function createBMI(data) {
  const res = await fetch(`${BASE_URL}/bmi`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteBMI(id) {
  const res = await fetch(`${BASE_URL}/bmi/${id}`, {
    method: 'DELETE',
    headers: authHeaders(),
  });
  return res.json();
}
