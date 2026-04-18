import { useAuth } from "@/context/AuthContext";
import { Building2, LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { NavLink } from "./NavLink";

const Navbar = () => {
  const { teacherName, logout, role } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="container mx-auto flex min-h-16 flex-wrap items-center justify-between gap-2 px-4 py-2">
        <button onClick={() => navigate("/dashboard")} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <Building2 className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-bold text-foreground">SmartCampus</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-sm">
          <NavLink to="/dashboard" className="rounded-md px-2 py-1 text-muted-foreground" activeClassName="bg-secondary text-foreground">Dashboard</NavLink>
          <NavLink to="/schedule" className="rounded-md px-2 py-1 text-muted-foreground" activeClassName="bg-secondary text-foreground">Schedule</NavLink>
          <NavLink to="/notifications" className="rounded-md px-2 py-1 text-muted-foreground" activeClassName="bg-secondary text-foreground">Notifications</NavLink>
          <NavLink to="/seating" className="rounded-md px-2 py-1 text-muted-foreground" activeClassName="bg-secondary text-foreground">Exam Seating</NavLink>
          {role === "admin" && (
            <NavLink to="/admin" className="rounded-md px-2 py-1 text-muted-foreground" activeClassName="bg-secondary text-foreground">Admin Portal</NavLink>
          )}
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full bg-secondary px-3 py-1.5 text-sm text-secondary-foreground sm:flex">
            <User className="h-3.5 w-3.5" />
            <span>{teacherName} ({role})</span>
          </div>
          <Button variant="ghost" size="icon" onClick={handleLogout} className="text-muted-foreground hover:text-foreground">
            <LogOut className="h-4.5 w-4.5" />
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
