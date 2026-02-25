import axios from "axios";
import { API_AUTH } from "../config";

export const loginUser = async (data: any) => {
  try {
    const res = await axios.post(`${API_AUTH}/login`, data);
    return res.data;
  } catch (err: any) {
    return err.response?.data || { error: "Server error" };
  }
};

export const registerUser = async (data: any) => {
  try {
    const res = await axios.post(`${API_AUTH}/register`, data);
    return res.data;
  } catch (err: any) {
    return err.response?.data || { error: "Server error" };
  }
};
