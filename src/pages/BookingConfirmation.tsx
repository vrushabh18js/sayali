import { useBooking } from "@/context/BookingContext";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ArrowLeft, CalendarDays, Clock, DoorOpen, Layers, User, Building2 } from "lucide-react";
import { motion } from "framer-motion";

const BookingConfirmation = () => {
  const { lastBooking } = useBooking();
  const navigate = useNavigate();

  if (!lastBooking) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container mx-auto px-4 py-16 text-center text-muted-foreground">
          No booking found. <button className="text-primary underline" onClick={() => navigate("/dashboard")}>Go to Dashboard</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto flex max-w-lg flex-col items-center px-4 py-16">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-available-bg"
        >
          <CheckCircle2 className="h-10 w-10 text-available" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mt-6 text-center">
          <h1 className="font-heading text-2xl font-bold text-foreground">Booking Confirmed!</h1>
          <p className="mt-2 text-muted-foreground">Your classroom has been reserved successfully.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="mt-8 w-full rounded-2xl border border-border bg-card p-6 shadow-sm"
        >
          <div className="space-y-4">
            {[
              { icon: DoorOpen, label: "Room", value: lastBooking.roomNumber },
              { icon: Layers, label: "Floor", value: lastBooking.floor },
              { icon: Building2, label: "Building", value: lastBooking.building },
              { icon: CalendarDays, label: "Date", value: lastBooking.date },
              { icon: Clock, label: "Time Slot", value: lastBooking.timeSlot },
              { icon: User, label: "Booked By", value: lastBooking.bookedBy },
            ].map((item) => (
              <div key={item.label} className="flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
                  <item.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">{item.label}</p>
                  <p className="text-sm font-medium text-foreground">{item.value}</p>
                </div>
              </div>
            ))}
            {lastBooking.purpose && (
              <div className="rounded-lg bg-secondary/50 p-3 text-sm text-secondary-foreground">
                <span className="text-muted-foreground">Purpose:</span> {lastBooking.purpose}
              </div>
            )}
          </div>
        </motion.div>

        <div className="mt-8 flex gap-3">
          <Button variant="outline" onClick={() => navigate("/dashboard")} className="gap-2">
            <ArrowLeft className="h-4 w-4" /> Dashboard
          </Button>
        </div>
      </main>
    </div>
  );
};

export default BookingConfirmation;
