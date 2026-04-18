import { useParams, useNavigate } from "react-router-dom";
import { rooms } from "@/data/mockData";
import { useAuth } from "@/context/AuthContext";
import { useBooking } from "@/context/BookingContext";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { DoorOpen, Users, Layers, MapPin, Monitor, Clock, ArrowLeft, CalendarPlus } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const statusConfig = {
  available: { label: "Available", badge: "bg-available-bg text-available" },
  occupied: { label: "Occupied", badge: "bg-occupied-bg text-occupied" },
  upcoming: { label: "Upcoming", badge: "bg-upcoming-bg text-upcoming" },
};

const RoomDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { teacherName } = useAuth();
  const { addBooking, hasConflict } = useBooking();
  const room = rooms.find((r) => r.id === id);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState("");
  const [purpose, setPurpose] = useState("");

  if (!room) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center text-muted-foreground">
          Room not found.
        </div>
      </div>
    );
  }

  const config = statusConfig[room.status];

  const handleBook = (slotTime: string) => {
    setSelectedSlot(slotTime);
    setBookingOpen(true);
  };

  const confirmBooking = () => {
    const bookingDate = new Date().toISOString().slice(0, 10);
    if (hasConflict(room.id, bookingDate, selectedSlot)) {
      window.alert("Slot already booked. Please select another time.");
      return;
    }

    const response = addBooking({
      id: `b-${Date.now()}`,
      roomId: room.id,
      roomNumber: room.number,
      floor: room.floor,
      building: room.building,
      date: bookingDate,
      timeSlot: selectedSlot,
      bookedBy: teacherName,
      bookedByRole: "teacher",
      purpose: purpose || "Lecture",
    });
    if (!response.ok) {
      window.alert(response.message);
      return;
    }

    setBookingOpen(false);
    setPurpose("");
    navigate("/booking-confirmation");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <button onClick={() => navigate("/dashboard")} className="mb-6 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to Dashboard
        </button>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-border bg-card p-6 shadow-sm lg:p-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <DoorOpen className="h-7 w-7" />
              </div>
              <div>
                <h1 className="font-heading text-2xl font-bold text-foreground">{room.number}</h1>
                <p className="text-muted-foreground">{room.department}</p>
              </div>
            </div>
            <span className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${config.badge}`}>
              {config.label}
            </span>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { icon: Layers, label: "Floor", value: room.floor },
              { icon: Users, label: "Capacity", value: `${room.capacity} seats` },
              { icon: MapPin, label: "Building", value: `${room.building}, Floor ${room.floor}` },
              { icon: Monitor, label: "Type", value: room.type },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-secondary/50 p-4">
                <item.icon className="h-5 w-5 text-muted-foreground" />
                <p className="mt-2 text-xs text-muted-foreground">{item.label}</p>
                <p className="mt-0.5 font-semibold text-foreground">{item.value}</p>
              </div>
            ))}
          </div>

          {room.amenities.length > 0 && (
            <div className="mt-6">
              <h3 className="text-sm font-medium text-muted-foreground">Amenities</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {room.amenities.map((a) => (
                  <span key={a} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">{a}</span>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* Timetable */}
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-6 rounded-2xl border border-border bg-card p-6 shadow-sm lg:p-8">
          <h2 className="mb-4 font-heading text-xl font-semibold text-foreground">Today's Timetable</h2>
          <div className="space-y-3">
            {room.timetable.map((slot, i) => {
              const sc = statusConfig[slot.status];
              return (
                <div key={i} className="flex items-center justify-between rounded-xl border border-border p-4">
                  <div className="flex items-center gap-4">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-foreground">{slot.time}</p>
                      {slot.subject ? (
                        <p className="text-sm text-muted-foreground">{slot.subject} — {slot.teacher}</p>
                      ) : (
                        <p className="text-sm text-muted-foreground">No class scheduled</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${sc.badge}`}>{sc.label}</span>
                    {slot.status === "available" && (
                      <Button size="sm" variant="outline" className="gap-1.5" onClick={() => handleBook(slot.time)}>
                        <CalendarPlus className="h-3.5 w-3.5" /> Book
                      </Button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </main>

      <Dialog open={bookingOpen} onOpenChange={setBookingOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-heading">Book {room.number}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="rounded-lg bg-secondary/50 p-3 text-sm">
              <p><span className="text-muted-foreground">Time:</span> {selectedSlot}</p>
              <p><span className="text-muted-foreground">Room:</span> {room.number} · Floor {room.floor}</p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="purpose">Purpose</Label>
              <Input id="purpose" placeholder="e.g. Guest Lecture" value={purpose} onChange={(e) => setPurpose(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setBookingOpen(false)}>Cancel</Button>
            <Button onClick={confirmBooking}>Confirm Booking</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default RoomDetails;
