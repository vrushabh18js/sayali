import Navbar from "@/components/Navbar";
import { rooms, students } from "@/data/mockData";
import { useMemo, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface SeatAllocation {
  studentId: string;
  studentName: string;
  branch: string;
  division: string;
  batch: string;
  roomNumber: string;
  benchNumber: number;
  seatNumber: number;
}

const SeatingGenerator = () => {
  const [count, setCount] = useState(60);
  const [benchSize, setBenchSize] = useState(2);

  const allocations = useMemo(() => {
    const list = students.slice(0, count);
    const availableRooms = [...rooms].sort((a, b) => b.capacity - a.capacity);
    const result: SeatAllocation[] = [];

    let studentIndex = 0;

    for (const room of availableRooms) {
      let benchNumber = 1;
      let seatNumber = 1;

      for (let seat = 0; seat < room.capacity && studentIndex < list.length; seat += 1) {
        const student = list[studentIndex];

        result.push({
          studentId: student.id,
          studentName: student.name,
          branch: student.branch,
          division: student.division,
          batch: student.batch,
          roomNumber: room.number,
          benchNumber,
          seatNumber,
        });

        studentIndex += 1;
        seatNumber += 1;

        if (seatNumber > benchSize) {
          seatNumber = 1;
          benchNumber += 1;
        }
      }

      if (studentIndex >= list.length) break;
    }

    return result;
  }, [benchSize, count]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold">Exam Seating Arrangement Generator</h1>
        <p className="text-muted-foreground">Auto-allocates classroom, bench, and seat for each student.</p>

        <div className="mt-5 grid gap-3 rounded-xl border bg-card p-4 sm:grid-cols-3">
          <Input type="number" value={count} onChange={(e) => setCount(Number(e.target.value || 0))} placeholder="Total students" />
          <Input type="number" value={benchSize} onChange={(e) => setBenchSize(Math.max(1, Number(e.target.value || 1)))} placeholder="Seats/bench" />
          <Button onClick={() => window.print()}>Print / Export PDF</Button>
        </div>

        <div className="mt-6 overflow-hidden rounded-xl border">
          <table className="w-full text-sm">
            <thead className="bg-secondary/50 text-left">
              <tr>
                <th className="px-3 py-2">Student</th>
                <th className="px-3 py-2">Division / Batch</th>
                <th className="px-3 py-2">Branch</th>
                <th className="px-3 py-2">Classroom</th>
                <th className="px-3 py-2">Bench</th>
                <th className="px-3 py-2">Seat</th>
              </tr>
            </thead>
            <tbody>
              {allocations.map((item) => (
                <tr key={item.studentId} className="border-t">
                  <td className="px-3 py-2">{item.studentName} ({item.studentId})</td>
                  <td className="px-3 py-2">{item.division} / {item.batch}</td>
                  <td className="px-3 py-2">{item.branch}</td>
                  <td className="px-3 py-2">{item.roomNumber}</td>
                  <td className="px-3 py-2">{item.benchNumber}</td>
                  <td className="px-3 py-2">{item.seatNumber}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default SeatingGenerator;
