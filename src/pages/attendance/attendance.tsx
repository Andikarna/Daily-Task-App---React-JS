/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState, useEffect } from "react";
import { apiFetch } from "../../utils/ApiFetch";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import {
  Calendar as CalendarIcon,
  CheckCircle2,
  XCircle,
  Clock,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../../components/ui/dialog";

export default function Attendance() {
  const [date, setDate] = useState<Date>(new Date());
  const [records, setRecords] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchAttendance() {
      try {
        const response = await apiFetch("http://localhost:8081/api/attendance");
        setRecords(response.data || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchAttendance();
  }, []);

  const [isOpen, setIsOpen] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  const handleConfirmAttendance = () => {
    // Jika sudah ada record hari ini, tidak tambah
    if (records.find((r) => r.date === today)) {
      setIsOpen(false);
      return;
    }
    setRecords([
      ...records,
      {
        date: today,
        status: "Present",
        type: "WFO",
        checkIn: "08:00",
        checkOut: "17:00",
        note: "Checked in successfully",
      },
    ]);
    setIsOpen(false);
  };

  const [isClockedIn, setIsClockedIn] = useState(false);
  const [isClockedOut, setIsClockedOut] = useState(false);

  const handleClockIn = () => {
    if (isClockedIn) return;
    const todayRecord = records.find(r => r.date === today);
    if (todayRecord) {
      todayRecord.checkIn = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      setRecords([...records, {
        date: today,
        status: "Present",
        type: "WFO",
        checkIn: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        note: "Checked in",
      }]);
    }
    setIsClockedIn(true);
  };

  const handleClockOut = () => {
    if (!isClockedIn || isClockedOut) return;
    const todayRecord = records.find(r => r.date === today);
    if (todayRecord) {
      todayRecord.checkOut = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
    setIsClockedOut(true);
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  function formatDate(isoString: string): string {
    const date = new Date(isoString);

    const day = String(date.getDate()).padStart(2, "0");
    const year = date.getFullYear();

    const months = ["January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"];
    const month = months[date.getMonth()];

    return `${day} ${month} ${year}`;
  }

  // function formatTime(isoString: string) {
  //   if (!isoString || isoString.startsWith("0001")) return "-"; // handle default zero date
  //   return new Date(isoString).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  // }

  return (
    <div className="py-2 space-y-6">

      <div className="flex gap-4 justify-end">
        <Button
          onClick={() => handleClockIn()}
          className={`flex items-center gap-2 bg-blue-600 text-white shadow-md hover:bg-blue-700 transition px-4 py-2 rounded-lg ${isClockedIn ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={isClockedIn}
        >
          <Clock className="w-5 h-5" />
          Clock In
        </Button>

        <Button
          onClick={() => handleClockOut()}
          className={`flex items-center gap-2 bg-yellow-600 text-white shadow-md hover:bg-yellow-700 transition px-4 py-2 rounded-lg ${!isClockedIn || isClockedOut ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={!isClockedIn || isClockedOut}
        >
          <Clock className="w-5 h-5" />
          Clock Out
        </Button>
      </div>


      {/* Riwayat Absensi */}
      <Card className="shadow-lg border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800">
            Attendance Records
          </CardTitle>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <p className="text-gray-500 text-sm">No records yet</p>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {records
                .sort((a, b) => (a.date < b.date ? 1 : -1))
                .map((record, idx) => (
                  <div
                    key={idx}
                    className="border rounded-xl shadow-sm p-4 bg-white hover:shadow-lg transition relative"
                  >
                    {/* Status Badge */}
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded-full ${record.status === "Present"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                          }`}
                      >
                        {record.status}
                      </span>
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700">
                        {record.type}
                      </span>
                    </div>

                    {/* Date */}
                    <p className="text-gray-800 font-medium mb-1">{formatDate(record.date)}</p>

                    {/* Note */}
                    {record.note && (
                      <p className="text-gray-500 text-sm mb-3 italic truncate">
                        {record.note}
                      </p>
                    )}

                    {/* Actions */}
                    <div className="flex justify-end gap-2">
                      <button className="text-blue-600 text-sm hover:underline">
                        Detail
                      </button>
                      <button className="text-yellow-600 text-sm hover:underline">
                        Edit
                      </button>
                      <button className="text-red-600 text-sm hover:underline">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}


            </div>
          )}
        </CardContent>
      </Card>


      {/* Pop-up Check In */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold">
              Confirm Attendance
            </DialogTitle>
            <DialogDescription>
              Do you want to check in for <b>{today}</b>?
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsOpen(false)}
              className="mr-2"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmAttendance}
              className="bg-blue-600 text-white hover:bg-blue-700"
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Kalender dan Detail History */}
      <Card className="shadow-lg border">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-blue-600" />
            Attendance Calendar
          </CardTitle>
        </CardHeader>

        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">

            {/* Kalender */}
            <div className="flex justify-center items-center h-full">
              <Calendar
                value={date}
                onChange={(newDate) => setDate(newDate as Date)}
                className="rounded-lg border p-2 shadow-sm"
              />
            </div>

            {/* History Detail */}
            <div className="flex flex-col border rounded-xl p-4 shadow-md bg-white w-full max-w-md mx-auto space-y-3">
              <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
                <CalendarIcon className="w-5 h-5 text-gray-600" />
                Attendance Detail
              </h3>

              {(() => {
                const selectedDate = (date as Date).toISOString().split("T")[0];
                const record = records.find((r) => r.date === selectedDate);

                if (!record) {
                  return (
                    <div className="flex flex-col items-center justify-center text-center text-gray-500 p-4">
                      <CalendarIcon className="w-10 h-10 mb-2 text-gray-400" />
                      <p className="text-sm">
                        No record found for <b>{selectedDate}</b>
                      </p>
                    </div>
                  );
                }

                return (
                  <div className="space-y-3">
                    {/* Date */}
                    <div className="text-gray-700 font-medium">{record.date}</div>

                    {/* Status & Type */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex items-center gap-1 px-3 py-1 text-xs font-semibold rounded-full shadow-sm ${record.status === "Present"
                          ? "bg-gradient-to-r from-green-100 to-green-200 text-green-800"
                          : "bg-gradient-to-r from-red-100 to-red-200 text-red-800"
                          }`}
                      >
                        {record.status === "Present" ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                        {record.status}
                      </span>
                      <span className="px-2 py-1 text-xs font-medium rounded-full bg-purple-100 text-purple-700">
                        {record.type}
                      </span>
                    </div>

                    {/* Check-in / Check-out */}
                    <div className="flex justify-between items-center text-gray-700 text-sm border-t border-gray-200 pt-2">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-blue-600" />
                        <span className="font-medium">In: {record.checkIn || "-"}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4 text-red-600" />
                        <span className="font-medium">Out: {record.checkOut || "-"}</span>
                      </div>
                    </div>

                    {/* Note */}
                    {record.note && (
                      <div className="text-gray-600 text-sm italic border-l-2 border-yellow-300 pl-2 mt-1">
                        "{record.note}"
                      </div>
                    )}
                  </div>
                );
              })()}
            </div>

          </div>
        </CardContent>
      </Card>

    </div>
  );
}
