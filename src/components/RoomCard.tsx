import { Room } from "@/data/mockData";
import { motion } from "framer-motion";
import { DoorOpen, Users, Layers, Clock } from "lucide-react";
import { useNavigate } from "react-router-dom";

const statusConfig = {
  available: {
    label: "Available",
    dot: "bg-available",
    badge: "bg-available-bg text-available",
  },
  occupied: {
    label: "Occupied",
    dot: "bg-occupied",
    badge: "bg-occupied-bg text-occupied",
  },
  upcoming: {
    label: "Upcoming",
    dot: "bg-upcoming",
    badge: "bg-upcoming-bg text-upcoming",
  },
};

const RoomCard = ({ room, index }: { room: Room; index: number }) => {
  const navigate = useNavigate();
  const config = statusConfig[room.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      onClick={() => navigate(`/room/${room.id}`)}
      className="group cursor-pointer rounded-xl border border-border bg-card p-5 shadow-sm transition-all hover:shadow-md hover:border-primary/30"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <DoorOpen className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold text-foreground">{room.number}</h3>
            <p className="text-sm text-muted-foreground">{room.department}</p>
          </div>
        </div>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${config.badge}`}>
          <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
          {config.label}
        </span>
      </div>

      <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Layers className="h-3.5 w-3.5" />
          Floor {room.floor}
        </span>
        <span className="flex items-center gap-1.5">
          <Users className="h-3.5 w-3.5" />
          {room.capacity} seats
        </span>
        {room.nextFreeAt && (
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            Free at {room.nextFreeAt}
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default RoomCard;
