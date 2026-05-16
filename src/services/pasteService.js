import axios from "axios";

const API_BASE_URL = "https://justpasteitapi.herokuapp.com";

export const createPaste = async (content) => {
  const response = await axios.post(`${API_BASE_URL}/add`, { content });
  return response.data;
};

export const getPaste = async (id) => {
  const response = await axios(`${API_BASE_URL}/add/${id}`);
  return response.data;
};
