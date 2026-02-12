import axios from "axios";

const AUTH_URL = "http://localhost:8086/api/auth";

export const loginUser = (user) =>
  axios.post(`${AUTH_URL}/login`, user);
