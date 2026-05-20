import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const dataCache = {
  // Pobiera listę klientów (z cache lub API)
  async getClients(forceRefresh = false) {
    const cached = localStorage.getItem("cache_clients");
    if (cached && !forceRefresh) {
      return JSON.parse(cached);
    }
    try {
      const res = await axios.get(`${API_URL}/clients`);
      localStorage.setItem("cache_clients", JSON.stringify(res.data));
      return res.data;
    } catch (err) {
      console.error("Error fetching clients to cache:", err);
      return cached ? JSON.parse(cached) : [];
    }
  },
  async getProjects(forceRefresh = false) {
    const cached = localStorage.getItem("cache_projects");
    if (cached && !forceRefresh) {
      return JSON.parse(cached);
    }
    try {
      const res = await axios.get(`${API_URL}/projects`);
      localStorage.setItem("cache_projects", JSON.stringify(res.data));
      return res.data;
    } catch (err) {
      console.error("Error fetching projects to cache:", err);
      return cached ? JSON.parse(cached) : [];
    }
  },

  // Pobiera listę estymacji (z cache lub API)
  async getEstimations(forceRefresh = false) {
    const cached = localStorage.getItem("cache_estimations");
    if (cached && !forceRefresh) {
      return JSON.parse(cached);
    }
    try {
      const res = await axios.get(`${API_URL}/estimations`);
      localStorage.setItem("cache_estimations", JSON.stringify(res.data));
      return res.data;
    } catch (err) {
      console.error("Error fetching estimations to cache:", err);
      return cached ? JSON.parse(cached) : [];
    }
  },

  // Czyści cały cache (np. przy wylogowywaniu się)
  clear() {
    localStorage.removeItem("cache_clients");
    localStorage.removeItem("cache_projects");
    localStorage.removeItem("cache_estimations");
  },
};