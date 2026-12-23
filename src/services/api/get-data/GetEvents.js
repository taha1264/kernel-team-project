import axios from "axios";

const BASE_URL = import.meta.env.VITE_MOCK_API;

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
  headers: { "Content-Type": undefined },
});

const getAllRegistrations = async () => {
  try {
    const { data } = await api.get("/registrations");

    return data;
  } catch (error) {
    if (error.response?.status === 404) return [];
    throw error;
  }
};

export const getEvents = async () => {
  const response = await api.get("/events");

  return response.data;
};

export const getEventsDetails = async (id) => {
  const response = await api.get(`/events/${id}`);

  return response.data;
};

// event's registers
export const getRegistrations = async (eventId) => {
  const registrations = await getAllRegistrations();

  return registrations.filter(
    (item) => String(item.eventId) === String(eventId),
  );
};

export const getCheckRegistrations = async (eventId, userId) => {
  const registrations = await getAllRegistrations();

  return registrations.filter(
    (item) =>
      String(item.eventId) === String(eventId) &&
      String(item.userId) === String(userId),
  );
};

// my events
export const getMyRegistrations = async (userId) => {
  const [allRegistrations, { data: events }] = await Promise.all([
    getAllRegistrations(),
    api.get("/events"),
  ]);

  const registrations = allRegistrations.filter(
    (item) => String(item.userId) === String(userId),
  );

  return registrations
    .map((registration) => {
      const event = events.find(
        (item) => String(item.id) === String(registration.eventId),
      );

      return event ? { data: event, registrations: registration } : null;
    })
    .filter(Boolean);
};