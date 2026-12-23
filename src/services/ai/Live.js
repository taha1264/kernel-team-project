import axios from "axios";
import { getItem } from "../../hooks/local-storage";

const API_URL = import.meta.env.VITE_AI_URL || "http://localhost:3001";

export const createLiveSession = async ({
  messageHistory,
  currentPage,
  currentPageData,
  userProfileInfo,
  language,
}) => {
  const { data } = await axios.post(`${API_URL}/api/live/session`, {
    messageHistory,
    currentPage,
    currentPageData,
    userProfileInfo,
    language,
    isAuthenticated: !!getItem("token"),
  });

  return data;
};

export const updateLiveContext = async ({
  messageHistory,
  currentPage,
  currentPageData,
  userProfileInfo,
  isAuthenticated,
  language,
}) => {
  const { data } = await axios.post(`${API_URL}/api/live/context`, {
    messageHistory,
    currentPage,
    currentPageData,
    userProfileInfo,
    isAuthenticated,
    language,
  });

  return data
};