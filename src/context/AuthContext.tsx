import React, { createContext, useContext, useState, ReactNode } from "react";
import { UserRole } from "@/data/mockData";

interface AuthContextType {
  isLoggedIn: boolean;
  teacherName: string;
  collegeId: string;
  role: UserRole;
  login: (id: string, name: string, role: UserRole) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [teacherName, setTeacherName] = useState("");
  const [collegeId, setCollegeId] = useState("");
  const [role, setRole] = useState<UserRole>("teacher");

  const login = (id: string, name: string, nextRole: UserRole) => {
    setCollegeId(id);
    setTeacherName(name);
    setRole(nextRole);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setTeacherName("");
    setCollegeId("");
    setRole("teacher");
  };

  return (
    <AuthContext.Provider value={{ isLoggedIn, teacherName, collegeId, role, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within AuthProvider");
  return context;
};
