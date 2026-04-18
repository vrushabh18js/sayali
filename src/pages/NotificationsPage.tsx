import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { useNotification } from "@/context/NotificationContext";
import { batches, divisions, students } from "@/data/mockData";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const NotificationsPage = () => {
  const { role, teacherName, collegeId } = useAuth();
  const { notifications, sendNotification } = useNotification();
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [type, setType] = useState<"Assignment" | "Class Change" | "Exam Update">("Assignment");
  const [audienceType, setAudienceType] = useState<"individual" | "batch" | "division" | "class">("class");
  const [audienceValue, setAudienceValue] = useState("");

  const visibleNotifications = useMemo(() => {
    if (role !== "student") return notifications;
    const me = students.find((s) => s.id === collegeId) || students[0];
    return notifications.filter((item) => {
      if (item.audienceType === "class") return true;
      if (item.audienceType === "batch") return item.audienceValue === me.batch;
      if (item.audienceType === "division") return item.audienceValue === me.division;
      if (item.audienceType === "individual") return item.audienceValue === me.id;
      return false;
    });
  }, [collegeId, notifications, role]);

  const canSend = role === "teacher" || role === "admin";

  const onSend = () => {
    if (!title.trim() || !message.trim()) return;
    sendNotification({
      title,
      message,
      type,
      audienceType,
      audienceValue: audienceType === "class" ? undefined : audienceValue,
      createdBy: teacherName,
    });
    setTitle("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto grid gap-6 px-4 py-8 lg:grid-cols-[1fr_1fr]">
        {canSend && (
          <section className="rounded-xl border bg-card p-5">
            <h2 className="text-xl font-semibold">Send Personalized Notification</h2>
            <div className="mt-4 space-y-3">
              <Input placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
              <Textarea placeholder="Message" value={message} onChange={(e) => setMessage(e.target.value)} />
              <Select value={type} onValueChange={(value) => setType(value as typeof type)}>
                <SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="Assignment">Assignment</SelectItem>
                  <SelectItem value="Class Change">Class Change</SelectItem>
                  <SelectItem value="Exam Update">Exam Update</SelectItem>
                </SelectContent>
              </Select>
              <Select value={audienceType} onValueChange={(value) => setAudienceType(value as typeof audienceType)}>
                <SelectTrigger><SelectValue placeholder="Audience" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="class">Entire Class</SelectItem>
                  <SelectItem value="division">Division</SelectItem>
                  <SelectItem value="batch">Batch</SelectItem>
                  <SelectItem value="individual">Individual Student</SelectItem>
                </SelectContent>
              </Select>

              {audienceType !== "class" && (
                <Select value={audienceValue} onValueChange={setAudienceValue}>
                  <SelectTrigger><SelectValue placeholder="Select target" /></SelectTrigger>
                  <SelectContent>
                    {audienceType === "division" && divisions.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                    {audienceType === "batch" && batches.map((b) => <SelectItem key={b} value={b}>{b}</SelectItem>)}
                    {audienceType === "individual" && students.map((s) => <SelectItem key={s.id} value={s.id}>{s.name} ({s.id})</SelectItem>)}
                  </SelectContent>
                </Select>
              )}

              <Button onClick={onSend} className="w-full">Send Notification</Button>
            </div>
          </section>
        )}

        <section className="rounded-xl border bg-card p-5">
          <h2 className="text-xl font-semibold">Notification Inbox</h2>
          <div className="mt-4 space-y-3">
            {visibleNotifications.map((item) => (
              <div key={item.id} className="rounded-lg border p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium">{item.title}</p>
                  <span className="text-xs text-muted-foreground">{new Date(item.createdAt).toLocaleString()}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.message}</p>
                <p className="mt-2 text-xs text-muted-foreground">{item.type} • From {item.createdBy}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default NotificationsPage;
