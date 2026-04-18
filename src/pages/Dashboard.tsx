import { useMemo, useState } from "react";
import { rooms, departments, floors } from "@/data/mockData";
import Navbar from "@/components/Navbar";
import StatCard from "@/components/StatCard";
import RoomCard from "@/components/RoomCard";
import { Building2, CheckCircle2, XCircle, Clock, Bell, CalendarDays } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useBooking } from "@/context/BookingContext";
import { useNotification } from "@/context/NotificationContext";

const Dashboard = () => {
  const [deptFilter, setDeptFilter] = useState("all");
  const [floorFilter, setFloorFilter] = useState("all");
  const [search, setSearch] = useState("");
  const { role } = useAuth();
  const { bookings } = useBooking();
  const { notifications } = useNotification();

  const filtered = useMemo(() => {
    return rooms.filter((r) => {
      if (deptFilter !== "all" && r.department !== deptFilter) return false;
      if (floorFilter !== "all" && r.floor !== Number(floorFilter)) return false;
      if (search && !r.number.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [deptFilter, floorFilter, search]);

  const stats = {
    total: rooms.length,
    available: rooms.filter((r) => r.status === "available").length,
    occupied: rooms.filter((r) => r.status === "occupied").length,
    upcoming: rooms.filter((r) => r.timetable.some((t) => t.status === "upcoming")).length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h1 className="font-heading text-2xl font-bold text-foreground">{role[0].toUpperCase() + role.slice(1)} Dashboard</h1>
          <p className="mt-1 text-muted-foreground">Live classroom availability and schedule intelligence</p>
        </motion.div>

        <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-6">
          <StatCard title="Total Rooms" value={stats.total} icon={Building2} variant="total" />
          <StatCard title="Available" value={stats.available} icon={CheckCircle2} variant="available" />
          <StatCard title="Occupied" value={stats.occupied} icon={XCircle} variant="occupied" />
          <StatCard title="Upcoming" value={stats.upcoming} icon={Clock} variant="upcoming" />
          <StatCard title="Bookings" value={bookings.length} icon={CalendarDays} variant="total" />
          <StatCard title="Alerts" value={notifications.length} icon={Bell} variant="upcoming" />
        </div>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Input placeholder="Search rooms..." value={search} onChange={(e) => setSearch(e.target.value)} className="sm:max-w-[200px]" />
          <Select value={deptFilter} onValueChange={setDeptFilter}>
            <SelectTrigger className="sm:w-[220px]"><SelectValue placeholder="Department" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={floorFilter} onValueChange={setFloorFilter}>
            <SelectTrigger className="sm:w-[170px]"><SelectValue placeholder="Floor" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Floors</SelectItem>
              {floors.map((f) => <SelectItem key={f} value={String(f)}>Floor {f}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((room, i) => <RoomCard key={room.id} room={room} index={i} />)}
          {filtered.length === 0 && <div className="col-span-full py-16 text-center text-muted-foreground">No rooms match your filters.</div>}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
