import axios from "axios";

const API = "https://todo-backend-3-d35a.onrender.com/api/v1";

export const getTodos = async () => {
  return axios.get(`${API}/gettodos`);
};

export const createTodo = async (data) => {
  return axios.post(`${API}/createtodo`, data);
};

export const deleteTodo = async (id) => {
  return axios.delete(`${API}/deletetodo/${id}`);
};

export const updateTodo = async (id, data) => {
  return axios.put(`${API}/updatetodo/${id}`, data);
};












