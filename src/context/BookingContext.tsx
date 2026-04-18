import React, { createContext, useContext, useMemo, useState, ReactNode } from "react";
import { Booking } from "@/data/mockData";

interface BookingContextType {
  bookings: Booking[];
  addBooking: (booking: Booking) => { ok: boolean; message: string };
  hasConflict: (roomId: string, date: string, timeSlot: string) => boolean;
  lastBooking: Booking | null;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

const seedBookings: Booking[] = [
  {
    id: "B-SEED-1",
    roomId: "r1",
    roomNumber: "CS-101",
    floor: 1,
    building: "A",
    date: "2026-04-18",
    timeSlot: "10:00 - 11:00",
    bookedBy: "Dr. Sharma",
    bookedByRole: "teacher",
    purpose: "Lecture",
    subject: "DSA",
  },
];

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [bookings, setBookings] = useState<Booking[]>(seedBookings);
  const [lastBooking, setLastBooking] = useState<Booking | null>(null);

  const hasConflict = (roomId: string, date: string, timeSlot: string) =>
    bookings.some((item) => item.roomId === roomId && item.date === date && item.timeSlot === timeSlot);

  const addBooking = (booking: Booking) => {
    if (hasConflict(booking.roomId, booking.date, booking.timeSlot)) {
      return { ok: false, message: "This slot is already booked. Please choose another slot." };
    }

    setBookings((prev) => [...prev, booking]);
    setLastBooking(booking);
    return { ok: true, message: "Booking confirmed" };
  };

  const value = useMemo(
    () => ({ bookings, addBooking, hasConflict, lastBooking }),
    [bookings, lastBooking],
  );

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within BookingProvider");
  return context;
};
