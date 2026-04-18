import Navbar from "@/components/Navbar";
import { useBooking } from "@/context/BookingContext";
import { rooms } from "@/data/mockData";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";

const SchedulePage = () => {
  const { bookings } = useBooking();
  const [view, setView] = useState<"daily" | "weekly">("daily");

  const slots = useMemo(() => {
    const source = view === "daily" ? rooms.flatMap((r) => r.timetable.map((t) => ({ room: r.number, ...t }))) : bookings.map((b) => ({
      room: b.roomNumber,
      time: `${b.date} | ${b.timeSlot}`,
      status: "occupied" as const,
      subject: b.subject || b.purpose,
      teacher: b.bookedBy,
    }));

    return source;
  }, [bookings, view]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Calendar Schedule</h1>
            <p className="text-muted-foreground">Daily/weekly classroom booking visibility</p>
          </div>
          <div className="flex gap-2">
            <Button variant={view === "daily" ? "default" : "outline"} onClick={() => setView("daily")}>Daily View</Button>
            <Button variant={view === "weekly" ? "default" : "outline"} onClick={() => setView("weekly")}>Weekly View</Button>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 text-left">
              <tr>
                <th className="px-4 py-3">Room</th>
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Subject/Purpose</th>
                <th className="px-4 py-3">Faculty</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {slots.slice(0, 40).map((slot, index) => (
                <tr key={`${slot.room}-${slot.time}-${index}`} className="border-t">
                  <td className="px-4 py-3">{slot.room}</td>
                  <td className="px-4 py-3">{slot.time}</td>
                  <td className="px-4 py-3">{slot.subject || "-"}</td>
                  <td className="px-4 py-3">{slot.teacher || "-"}</td>
                  <td className="px-4 py-3 capitalize">{slot.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default SchedulePage;
