// src/api.js
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export const getEmployees = async () => {
  const response = await fetch(`${API_BASE_URL}/users`);
  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  return response.json();
};