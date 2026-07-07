const BASE_URL = "http://localhost:5000/api";

// Helper function to get token
const getToken = () => localStorage.getItem("token");

// Helper function for headers
const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${getToken()}`,
});

// --------- AUTH ---------

const register = async (name, email, password) => {
  const res = await fetch(`${BASE_URL}/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password }),
  });
  const data = await res.json();
  if (data.token) localStorage.setItem("token", data.token);
  return data;
};

const login = async (email, password) => {
  const res = await fetch(`${BASE_URL}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json();
  if (data.token) localStorage.setItem("token", data.token);
  return data;
};

const logout = () => localStorage.removeItem("token");

// --------- ITEMS ---------

const getItems = async () => {
  const res = await fetch(`${BASE_URL}/items`, {
    headers: authHeaders(),
  });
  return await res.json();
};

const createItem = async (title, description, imageFile) => {
  const formData = new FormData();
  formData.append("title", title);
  formData.append("description", description);
  if (imageFile) formData.append("image", imageFile);

  const res = await fetch(`${BASE_URL}/items`, {
    method: "POST",
    headers: { Authorization: `Bearer ${getToken()}` }, // NO Content-Type for FormData
    body: formData,
  });
  return await res.json();
};

const deleteItem = async (id) => {
  const res = await fetch(`${BASE_URL}/items/${id}`, {
    method: "DELETE",
    headers: authHeaders(),
  });
  return await res.json();
};