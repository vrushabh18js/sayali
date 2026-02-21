import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  variant: "total" | "available" | "occupied" | "upcoming";
}

const variantStyles = {
  total: "bg-secondary text-secondary-foreground",
  available: "bg-available-bg text-available",
  occupied: "bg-occupied-bg text-occupied",
  upcoming: "bg-upcoming-bg text-upcoming",
};

const iconStyles = {
  total: "bg-primary/10 text-primary",
  available: "bg-available/10 text-available",
  occupied: "bg-occupied/10 text-occupied",
  upcoming: "bg-upcoming/10 text-upcoming",
};

const StatCard = ({ title, value, icon: Icon, variant }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className={`rounded-xl border border-border bg-card p-5 shadow-sm`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-1 text-3xl font-bold text-foreground">{value}</p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconStyles[variant]}`}>
          <Icon className="h-6 w-6" />
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
