import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/reservations"
});

export const getAvailability = async (
  date: string,
  time: string,
  guests: number
) => {
  const response = await API.get("/availability", {
    params: { date, time, guests }
  });
  return response.data;
};

export const createReservation = async (data: {
  date: string;
  time: string;
  guests: number;
  table: string;
}) => {
  const response = await API.post("/", data);
  return response.data;
};
