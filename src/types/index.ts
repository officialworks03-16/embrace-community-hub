export type Role = "Admin" | "Organizer" | "Student";

export interface User {
  id: string;
  username: string;
  password: string;
  role: Role;
}

export interface Event {
  id: number;
  name: string;
  date: string;
  venue: string;
  capacity: number;
}

export interface Registration {
  regId: string;
  studentName: string;
  studentId: string;
  eventId: number;
}
