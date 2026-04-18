export type UserRole = "admin" | "teacher" | "student";
export type RoomStatus = "available" | "occupied" | "upcoming";
export type RoomType = "Lecture Hall" | "Lab";

export interface TimeSlot {
  time: string;
  subject?: string;
  teacher?: string;
  status: RoomStatus;
}

export interface Room {
  id: string;
  number: string;
  floor: number;
  building: string;
  capacity: number;
  department: string;
  type: RoomType;
  status: RoomStatus;
  currentSubject?: string;
  nextFreeAt?: string;
  amenities: string[];
  timetable: TimeSlot[];
}

export interface Booking {
  id: string;
  roomId: string;
  roomNumber: string;
  floor: number;
  building: string;
  date: string;
  timeSlot: string;
  bookedBy: string;
  bookedByRole: UserRole;
  purpose: string;
  subject?: string;
}

export interface Student {
  id: string;
  name: string;
  email: string;
  division: string;
  batch: string;
  branch: string;
}

export interface Teacher {
  id: string;
  name: string;
  department: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "Assignment" | "Class Change" | "Exam Update";
  audienceType: "individual" | "batch" | "division" | "class";
  audienceValue?: string;
  createdAt: string;
  createdBy: string;
}

export const divisions = ["FY-A", "FY-B", "SY-A", "TY-A"];
export const batches = ["Batch-1", "Batch-2", "Batch-3"];
export const departments = ["Computer Science", "Electronics", "Mechanical", "Civil", "Mathematics"];
export const floors = [1, 2, 3, 4];

export const students: Student[] = [
  { id: "STU-001", name: "Aarav Shah", email: "aarav@college.edu", division: "FY-A", batch: "Batch-1", branch: "Computer Science" },
  { id: "STU-002", name: "Priya Nair", email: "priya@college.edu", division: "FY-A", batch: "Batch-2", branch: "Electronics" },
  { id: "STU-003", name: "Riya Singh", email: "riya@college.edu", division: "SY-A", batch: "Batch-1", branch: "Mechanical" },
  { id: "STU-004", name: "Karan Iyer", email: "karan@college.edu", division: "TY-A", batch: "Batch-3", branch: "Civil" },
  { id: "STU-005", name: "Neha Patil", email: "neha@college.edu", division: "SY-A", batch: "Batch-2", branch: "Computer Science" },
  { id: "STU-006", name: "Manav Rao", email: "manav@college.edu", division: "FY-B", batch: "Batch-1", branch: "Mathematics" },
];

export const teachers: Teacher[] = [
  { id: "TCH-001", name: "Dr. Sharma", department: "Computer Science" },
  { id: "TCH-002", name: "Prof. Iyer", department: "Electronics" },
  { id: "TCH-003", name: "Dr. Patel", department: "Mechanical" },
];

export const rooms: Room[] = [
  {
    id: "r1", number: "CS-101", floor: 1, building: "A", capacity: 60, department: "Computer Science", type: "Lecture Hall",
    status: "available", amenities: ["Projector", "AC", "Whiteboard"],
    timetable: [
      { time: "09:00 - 10:00", subject: "Data Structures", teacher: "Dr. Sharma", status: "occupied" },
      { time: "10:00 - 11:00", status: "available" },
      { time: "11:00 - 12:00", subject: "Algorithms", teacher: "Prof. Mehta", status: "occupied" },
      { time: "12:00 - 01:00", status: "available" },
      { time: "02:00 - 03:00", status: "available" },
      { time: "03:00 - 04:00", subject: "OS Lab", teacher: "Dr. Gupta", status: "upcoming" },
    ],
  },
  {
    id: "r2", number: "CS-102", floor: 1, building: "A", capacity: 40, department: "Computer Science", type: "Lab",
    status: "occupied", currentSubject: "Database Systems", nextFreeAt: "11:00 AM",
    amenities: ["Projector", "Whiteboard"],
    timetable: [
      { time: "09:00 - 10:00", subject: "Database Systems", teacher: "Dr. Verma", status: "occupied" },
      { time: "10:00 - 11:00", subject: "DBMS Lab", teacher: "Dr. Verma", status: "occupied" },
      { time: "11:00 - 12:00", status: "available" },
      { time: "12:00 - 01:00", status: "available" },
      { time: "02:00 - 03:00", subject: "Networks", teacher: "Prof. Das", status: "upcoming" },
      { time: "03:00 - 04:00", status: "available" },
    ],
  },
  {
    id: "r3", number: "EC-201", floor: 2, building: "B", capacity: 50, department: "Electronics", type: "Lecture Hall",
    status: "available", amenities: ["Projector", "AC", "Lab Equipment"],
    timetable: [
      { time: "09:00 - 10:00", status: "available" },
      { time: "10:00 - 11:00", status: "available" },
      { time: "11:00 - 12:00", subject: "Signal Processing", teacher: "Dr. Roy", status: "upcoming" },
      { time: "12:00 - 01:00", status: "available" },
      { time: "02:00 - 03:00", status: "available" },
      { time: "03:00 - 04:00", status: "available" },
    ],
  },
  {
    id: "r4", number: "ME-301", floor: 3, building: "C", capacity: 80, department: "Mechanical", type: "Lecture Hall",
    status: "available", amenities: ["Projector", "AC", "Whiteboard", "Smart Board"],
    timetable: [
      { time: "09:00 - 10:00", status: "available" },
      { time: "10:00 - 11:00", subject: "Thermodynamics", teacher: "Dr. Patel", status: "upcoming" },
      { time: "11:00 - 12:00", status: "available" },
      { time: "12:00 - 01:00", status: "available" },
      { time: "02:00 - 03:00", subject: "Fluid Mechanics", teacher: "Prof. Singh", status: "upcoming" },
      { time: "03:00 - 04:00", status: "available" },
    ],
  },
  {
    id: "r5", number: "CV-401", floor: 4, building: "D", capacity: 55, department: "Civil", type: "Lab",
    status: "available", amenities: ["Projector", "AC", "Whiteboard"],
    timetable: [
      { time: "09:00 - 10:00", status: "available" },
      { time: "10:00 - 11:00", status: "available" },
      { time: "11:00 - 12:00", status: "available" },
      { time: "12:00 - 01:00", subject: "Structural Analysis", teacher: "Dr. Reddy", status: "upcoming" },
      { time: "02:00 - 03:00", status: "available" },
      { time: "03:00 - 04:00", status: "available" },
    ],
  },
];

export const initialNotifications: NotificationItem[] = [
  {
    id: "N-1",
    title: "Assignment 3 Deadline",
    message: "Submit DSA Assignment 3 by 6 PM tomorrow.",
    type: "Assignment",
    audienceType: "division",
    audienceValue: "FY-A",
    createdAt: "2026-04-17T10:00:00Z",
    createdBy: "Dr. Sharma",
  },
  {
    id: "N-2",
    title: "Exam Hall Update",
    message: "End-sem seating chart has been published on portal.",
    type: "Exam Update",
    audienceType: "class",
    createdAt: "2026-04-16T09:30:00Z",
    createdBy: "Exam Cell",
  },
];
