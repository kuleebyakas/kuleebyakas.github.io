import axios from "axios";

export const api = axios.create({
  baseURL: `${process.env.BACKEND_URL}/api`,
  headers: {
    Authorization: `Bearer ${process.env.API_TOKEN}`,
  },
});
