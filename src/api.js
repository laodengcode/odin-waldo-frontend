import axios from "axios";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({
  baseURL: API_BASE,
});

// Games
export const getGames = () => api.get("/api/games");
export const getGame = (id) => api.get(`/api/games/${id}`);

// Session
export const startSession = (gameId) => api.post("/api/session/start", { gameId });
export const validateCharacter = (data) => api.post("/api/validate", data);
export const submitScore = (data) => api.post("/api/score", data);

// Leaderboard
export const getLeaderboard = (gameId) => api.get(`/api/leaderboard/${gameId}`);
