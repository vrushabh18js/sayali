import React, { createContext, ReactNode, useContext, useMemo, useState } from "react";
import { NotificationItem, initialNotifications } from "@/data/mockData";

interface NotificationContextType {
  notifications: NotificationItem[];
  sendNotification: (item: Omit<NotificationItem, "id" | "createdAt">) => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider = ({ children }: { children: ReactNode }) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);

  const sendNotification = (item: Omit<NotificationItem, "id" | "createdAt">) => {
    const created: NotificationItem = {
      ...item,
      id: `N-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setNotifications((prev) => [created, ...prev]);
  };

  const value = useMemo(() => ({ notifications, sendNotification }), [notifications]);
  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotification must be used within NotificationProvider");
  return context;
};
