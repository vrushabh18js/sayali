export type RoomStatus = "available" | "occupied" | "upcoming";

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
  capacity: number;
  department: string;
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
  date: string;
  timeSlot: string;
  bookedBy: string;
  purpose: string;
}

export const departments = ["Computer Science", "Electronics", "Mechanical", "Civil", "Mathematics"];
export const floors = [1, 2, 3, 4];

export const rooms: Room[] = [
  {
    id: "r1", number: "CS-101", floor: 1, capacity: 60, department: "Computer Science",
    status: "available", amenities: ["Projector", "AC", "Whiteboard"],
    timetable: [
      { time: "9:00 - 10:00", subject: "Data Structures", teacher: "Dr. Sharma", status: "occupied" },
      { time: "10:00 - 11:00", status: "available" },
      { time: "11:00 - 12:00", subject: "Algorithms", teacher: "Prof. Mehta", status: "occupied" },
      { time: "12:00 - 1:00", status: "available" },
      { time: "2:00 - 3:00", status: "available" },
      { time: "3:00 - 4:00", subject: "OS Lab", teacher: "Dr. Gupta", status: "upcoming" },
    ],
  },
  {
    id: "r2", number: "CS-102", floor: 1, capacity: 40, department: "Computer Science",
    status: "occupied", currentSubject: "Database Systems", nextFreeAt: "11:00 AM",
    amenities: ["Projector", "Whiteboard"],
    timetable: [
      { time: "9:00 - 10:00", subject: "Database Systems", teacher: "Dr. Verma", status: "occupied" },
      { time: "10:00 - 11:00", subject: "DBMS Lab", teacher: "Dr. Verma", status: "occupied" },
      { time: "11:00 - 12:00", status: "available" },
      { time: "12:00 - 1:00", status: "available" },
      { time: "2:00 - 3:00", subject: "Networks", teacher: "Prof. Das", status: "upcoming" },
      { time: "3:00 - 4:00", status: "available" },
    ],
  },
  {
    id: "r3", number: "EC-201", floor: 2, capacity: 50, department: "Electronics",
    status: "available", amenities: ["Projector", "AC", "Lab Equipment"],
    timetable: [
      { time: "9:00 - 10:00", status: "available" },
      { time: "10:00 - 11:00", status: "available" },
      { time: "11:00 - 12:00", subject: "Signal Processing", teacher: "Dr. Roy", status: "upcoming" },
      { time: "12:00 - 1:00", status: "available" },
      { time: "2:00 - 3:00", status: "available" },
      { time: "3:00 - 4:00", status: "available" },
    ],
  },
  {
    id: "r4", number: "EC-202", floor: 2, capacity: 35, department: "Electronics",
    status: "occupied", currentSubject: "VLSI Design", nextFreeAt: "12:00 PM",
    amenities: ["Projector", "Lab Equipment"],
    timetable: [
      { time: "9:00 - 10:00", subject: "VLSI Design", teacher: "Prof. Iyer", status: "occupied" },
      { time: "10:00 - 11:00", subject: "VLSI Lab", teacher: "Prof. Iyer", status: "occupied" },
      { time: "11:00 - 12:00", subject: "Embedded Systems", teacher: "Dr. Nair", status: "occupied" },
      { time: "12:00 - 1:00", status: "available" },
      { time: "2:00 - 3:00", status: "available" },
      { time: "3:00 - 4:00", subject: "Microprocessors", teacher: "Dr. Nair", status: "upcoming" },
    ],
  },
  {
    id: "r5", number: "ME-301", floor: 3, capacity: 80, department: "Mechanical",
    status: "available", amenities: ["Projector", "AC", "Whiteboard", "Smart Board"],
    timetable: [
      { time: "9:00 - 10:00", status: "available" },
      { time: "10:00 - 11:00", subject: "Thermodynamics", teacher: "Dr. Patel", status: "upcoming" },
      { time: "11:00 - 12:00", status: "available" },
      { time: "12:00 - 1:00", status: "available" },
      { time: "2:00 - 3:00", subject: "Fluid Mechanics", teacher: "Prof. Singh", status: "upcoming" },
      { time: "3:00 - 4:00", status: "available" },
    ],
  },
  {
    id: "r6", number: "ME-302", floor: 3, capacity: 45, department: "Mechanical",
    status: "occupied", currentSubject: "Machine Design", nextFreeAt: "10:00 AM",
    amenities: ["Projector", "Whiteboard"],
    timetable: [
      { time: "9:00 - 10:00", subject: "Machine Design", teacher: "Dr. Kumar", status: "occupied" },
      { time: "10:00 - 11:00", status: "available" },
      { time: "11:00 - 12:00", status: "available" },
      { time: "12:00 - 1:00", subject: "CAD Lab", teacher: "Prof. Joshi", status: "upcoming" },
      { time: "2:00 - 3:00", status: "available" },
      { time: "3:00 - 4:00", status: "available" },
    ],
  },
  {
    id: "r7", number: "CV-401", floor: 4, capacity: 55, department: "Civil",
    status: "available", amenities: ["Projector", "AC", "Whiteboard"],
    timetable: [
      { time: "9:00 - 10:00", status: "available" },
      { time: "10:00 - 11:00", status: "available" },
      { time: "11:00 - 12:00", status: "available" },
      { time: "12:00 - 1:00", subject: "Structural Analysis", teacher: "Dr. Reddy", status: "upcoming" },
      { time: "2:00 - 3:00", status: "available" },
      { time: "3:00 - 4:00", status: "available" },
    ],
  },
  {
    id: "r8", number: "MA-401", floor: 4, capacity: 70, department: "Mathematics",
    status: "occupied", currentSubject: "Linear Algebra", nextFreeAt: "11:00 AM",
    amenities: ["Projector", "Whiteboard", "Smart Board"],
    timetable: [
      { time: "9:00 - 10:00", subject: "Linear Algebra", teacher: "Dr. Rao", status: "occupied" },
      { time: "10:00 - 11:00", subject: "Calculus", teacher: "Dr. Rao", status: "occupied" },
      { time: "11:00 - 12:00", status: "available" },
      { time: "12:00 - 1:00", status: "available" },
      { time: "2:00 - 3:00", subject: "Statistics", teacher: "Prof. Mishra", status: "upcoming" },
      { time: "3:00 - 4:00", status: "available" },
    ],
  },
];
