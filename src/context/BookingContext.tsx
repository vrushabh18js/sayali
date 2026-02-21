import React, { createContext, useContext, useState, ReactNode } from "react";
import { Booking } from "@/data/mockData";

interface BookingContextType {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  lastBooking: Booking | null;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export const BookingProvider = ({ children }: { children: ReactNode }) => {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [lastBooking, setLastBooking] = useState<Booking | null>(null);

  const addBooking = (booking: Booking) => {
    setBookings((prev) => [...prev, booking]);
    setLastBooking(booking);
  };

  return (
    <BookingContext.Provider value={{ bookings, addBooking, lastBooking }}>
      {children}
    </BookingContext.Provider>
  );
};

export const useBooking = () => {
  const context = useContext(BookingContext);
  if (!context) throw new Error("useBooking must be used within BookingProvider");
  return context;
};
