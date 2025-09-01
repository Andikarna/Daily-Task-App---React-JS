import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";

type AttendanceCardProps = {
  name: string;
  checkIn: string;
  checkOut: string;
  status: "Present" | "Absent" | "Late";
};

export function AttendanceCard({ name, checkIn, checkOut, status }: AttendanceCardProps) {
  return (
    <Card className="mb-3 shadow-sm">
      <CardHeader className="flex flex-row justify-between items-center">
        <CardTitle className="text-base">{name}</CardTitle>
        <span
          className={`px-2 py-1 text-xs rounded ${
            status === "Present"
              ? "bg-green-100 text-green-700"
              : status === "Absent"
              ? "bg-red-100 text-red-700"
              : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {status}
        </span>
      </CardHeader>
      <CardContent className="flex justify-between text-sm text-gray-600">
        <span>In: {checkIn}</span>
        <span>Out: {checkOut}</span>
      </CardContent>
    </Card>
  );
}
