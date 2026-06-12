// src/services/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

// ─── Portfolio Data ───────────────────────────────────────

// Fetch all portfolio data at once
export const fetchPortfolioData = () => API.get('/portfolio');

export const fetchProjects = () => API.get('/portfolio/projects');
export const fetchSkills = () => API.get('/portfolio/skills');
export const fetchExperience = () => API.get('/portfolio/experience');
export const fetchEducation = () => API.get('/portfolio/education');
export const fetchCertifications = () => API.get('/portfolio/certifications');

// ─── Contact ──────────────────────────────────────────────

export const submitContactForm = (formData) =>
  API.post('/contact', formData);

export default API;
