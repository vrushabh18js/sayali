import Navbar from "@/components/Navbar";
import { useAuth } from "@/context/AuthContext";
import { rooms as seedRooms, students as seedStudents, teachers as seedTeachers } from "@/data/mockData";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const AdminPortal = () => {
  const { role } = useAuth();
  const [students, setStudents] = useState(seedStudents);
  const [teachers, setTeachers] = useState(seedTeachers);
  const [classrooms, setClassrooms] = useState(seedRooms);
  const [newStudent, setNewStudent] = useState("");
  const [newTeacher, setNewTeacher] = useState("");
  const [newClassroom, setNewClassroom] = useState("");

  if (role !== "admin") {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-10">
          <p className="rounded-lg border bg-card p-4">Admin access only.</p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">Admin Portal (Super Control Panel)</h1>
        <p className="text-muted-foreground">Manage students, teachers, classrooms, and system settings.</p>

        <div className="mt-6 grid gap-4 lg:grid-cols-3">
          <section className="rounded-xl border bg-card p-4">
            <h2 className="font-semibold">Students ({students.length})</h2>
            <div className="mt-3 flex gap-2">
              <Input value={newStudent} onChange={(e) => setNewStudent(e.target.value)} placeholder="Student name" />
              <Button onClick={() => newStudent.trim() && setStudents((prev) => [...prev, { id: `STU-${Date.now()}`, name: newStudent, email: "-", division: "FY-A", batch: "Batch-1", branch: "Computer Science" }])}>Add</Button>
            </div>
          </section>

          <section className="rounded-xl border bg-card p-4">
            <h2 className="font-semibold">Teachers ({teachers.length})</h2>
            <div className="mt-3 flex gap-2">
              <Input value={newTeacher} onChange={(e) => setNewTeacher(e.target.value)} placeholder="Teacher name" />
              <Button onClick={() => newTeacher.trim() && setTeachers((prev) => [...prev, { id: `TCH-${Date.now()}`, name: newTeacher, department: "Computer Science" }])}>Add</Button>
            </div>
          </section>

          <section className="rounded-xl border bg-card p-4">
            <h2 className="font-semibold">Classrooms ({classrooms.length})</h2>
            <div className="mt-3 flex gap-2">
              <Input value={newClassroom} onChange={(e) => setNewClassroom(e.target.value)} placeholder="Room no" />
              <Button onClick={() => newClassroom.trim() && setClassrooms((prev) => [...prev, {
                id: `R-${Date.now()}`,
                number: newClassroom,
                floor: 1,
                building: "A",
                capacity: 60,
                department: "Computer Science",
                type: "Lecture Hall",
                status: "available",
                amenities: ["Projector"],
                timetable: [],
              }])}>Add</Button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};

export default AdminPortal;
