import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5001/api";

const client = axios.create({
  baseURL: API_BASE_URL
});

export const fetchTodos = async () => {
  const { data } = await client.get("/todos");
  return data;
};

export const createTodo = async (title) => {
  const { data } = await client.post("/todos", { title });
  return data;
};

export const updateTodo = async (id, payload) => {
  const { data } = await client.put(`/todos/${id}`, payload);
  return data;
};

export const deleteTodo = async (id) => {
  await client.delete(`/todos/${id}`);
};
