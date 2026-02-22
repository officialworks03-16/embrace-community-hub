import { create } from "zustand";
import { User, Event, Registration } from "@/types";

interface AppState {
  users: User[];
  currentUser: User | null;
  events: Event[];
  nextEventId: number;
  registrations: Registration[];
  registerStudent: (username: string, password: string) => boolean;
  login: (username: string, password: string) => User | null;
  logout: () => void;
  changePassword: (newPassword: string) => void;
  createEvent: (name: string, date: string, venue: string, capacity: number) => void;
  updateEvent: (id: number, name: string, date: string, venue: string, capacity: number) => void;
  deleteEvent: (id: number) => void;
  registerForEvent: (eventId: number) => string | null;
  getMyRegistrations: () => Registration[];
  isRegisteredForEvent: (eventId: number) => boolean;
}

export const useAppStore = create<AppState>((set, get) => ({
  users: [
    { id: "1", username: "admin", password: "admin123", role: "Admin" },
    { id: "2", username: "org", password: "org123", role: "Organizer" },
  ],
  currentUser: null,
  events: [
    { id: 1, name: "Tech Conference 2026", date: "2026-03-15", venue: "Convention Center", capacity: 500 },
    { id: 2, name: "Hackathon Spring", date: "2026-04-10", venue: "Innovation Hub", capacity: 200 },
    { id: 3, name: "Workshop: AI Basics", date: "2026-03-25", venue: "Room 101", capacity: 50 },
  ],
  nextEventId: 4,
  registrations: [],

  registerStudent: (username, password) => {
    const exists = get().users.some((u) => u.username === username);
    if (exists) return false;
    set((s) => ({
      users: [...s.users, { id: crypto.randomUUID(), username, password, role: "Student" }],
    }));
    return true;
  },

  login: (username, password) => {
    const user = get().users.find((u) => u.username === username && u.password === password);
    if (user) {
      set({ currentUser: user });
      return user;
    }
    return null;
  },

  logout: () => set({ currentUser: null }),

  changePassword: (newPassword) => {
    const cur = get().currentUser;
    if (!cur) return;
    set((s) => ({
      users: s.users.map((u) => (u.id === cur.id ? { ...u, password: newPassword } : u)),
      currentUser: { ...cur, password: newPassword },
    }));
  },

  createEvent: (name, date, venue, capacity) => {
    set((s) => ({
      events: [...s.events, { id: s.nextEventId, name, date, venue, capacity }],
      nextEventId: s.nextEventId + 1,
    }));
  },

  updateEvent: (id, name, date, venue, capacity) => {
    set((s) => ({
      events: s.events.map((e) => (e.id === id ? { ...e, name, date, venue, capacity } : e)),
    }));
  },

  deleteEvent: (id) => {
    set((s) => ({ events: s.events.filter((e) => e.id !== id) }));
  },

  registerForEvent: (eventId) => {
    const cur = get().currentUser;
    if (!cur) return null;
    const already = get().registrations.some((r) => r.studentUsername === cur.username && r.eventId === eventId);
    if (already) return null;
    const regId = "REG" + (1000 + get().registrations.length + 1);
    set((s) => ({
      registrations: [...s.registrations, { regId, studentUsername: cur.username, eventId }],
    }));
    return regId;
  },

  getMyRegistrations: () => {
    const cur = get().currentUser;
    if (!cur) return [];
    return get().registrations.filter((r) => r.studentUsername === cur.username);
  },

  isRegisteredForEvent: (eventId) => {
    const cur = get().currentUser;
    if (!cur) return false;
    return get().registrations.some((r) => r.studentUsername === cur.username && r.eventId === eventId);
  },
}));
