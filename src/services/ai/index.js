import axios from "axios";
import { getItem } from "../../hooks/local-storage";

const api = axios.create({
  baseURL: "http://localhost:3001",
});

export const sendMessageToAi = async (messageHistory, toolResult = null, currentPage, currentPageData, userProfileInfo, language) => {
  const response = await api.post("/api/chat", {
    messageHistory,
    isAuthenticated: !!getItem("token"),
    toolResult,
    currentPage,
    currentPageData,
    userProfileInfo,
    language,
  });

  return response.data;
};