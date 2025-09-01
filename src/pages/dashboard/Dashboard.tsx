import { Card, CardContent } from "../../components/card";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  CheckCircle,
  UserCheck,
  Folder,
  ClipboardList,
  Check,
  Clock,
  Users,
  Briefcase,
  Mail,
  Calendar,
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    { title: "Task Selesai", value: 42, icon: <CheckCircle className="w-5 h-5 text-green-600" /> },
    { title: "Absensi Harian", value: "95%", icon: <UserCheck className="w-5 h-5 text-blue-600" /> },
    { title: "Project Aktif", value: 5, icon: <Folder className="w-5 h-5 text-purple-600" /> },
    { title: "Assignment", value: 12, icon: <ClipboardList className="w-5 h-5 text-orange-600" /> },
  ];

  const absensi = [
    { hari: "Kamis", tanggal: "2025-08-28", masuk: "08:10", keluar: "17:00", status: "Hadir", approval: "Approved" },
    { hari: "Jumat", tanggal: "2025-08-29", masuk: "-", keluar: "-", status: "Izin", approval: "Waiting" },
    { hari: "Sabtu", tanggal: "2025-08-30", masuk: "08:15", keluar: "16:45", status: "Hadir", approval: "Approved" },
  ];

  const projects = [
    { nama: "Website Redesign", deadline: "2025-09-15", anggota: 6 },
    { nama: "Mobile App", deadline: "2025-10-01", anggota: 4 },
    { nama: "AI Research", deadline: "2025-11-05", anggota: 8 },
  ];

  const meetings = [
    { title: "Weekly Standup", date: "2025-09-01", time: "09:00" },
    { title: "Client Presentation", date: "2025-09-03", time: "13:30" },
    { title: "Project Review", date: "2025-09-05", time: "10:00" },
  ];

  const data = [
    { day: "Sen", task: 5 },
    { day: "Sel", task: 7 },
    { day: "Rab", task: 6 },
    { day: "Kam", task: 9 },
    { day: "Jum", task: 4 },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Main Content */}
      <div className="flex-1 px-4 space-y-4">
        {/* Header Dashboard */}
        <div className="flex items-center justify-between ">
          <h1 className="text-2xl font-bold text-gray-800">Dashboard</h1>
          <select className="border rounded-lg px-3 py-1 text-sm shadow-sm">
            <option>Agustus 2025</option>
            <option>September 2025</option>
            <option>Oktober 2025</option>
          </select>
        </div>

        {/* Statistik + Grafik */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Statistik */}
          <div className="lg:col-span-1 grid grid-cols-2 gap-3">
            {stats.map((s, i) => (
              <Card key={i} className="shadow hover:shadow-md transition">
                <CardContent className="p-3 flex items-center space-x-3">
                  <div className="p-2 bg-gray-100 rounded-lg">{s.icon}</div>
                  <div>
                    <p className="text-lg font-bold text-gray-700">{s.value}</p>
                    <p className="text-xs text-gray-500">{s.title}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Grafik */}
          <Card className="lg:col-span-2 shadow">
            <CardContent className="p-3">
              <h2 className="text-sm font-bold text-gray-700 mb-2">
                Grafik Kinerja Mingguan
              </h2>
              <ResponsiveContainer width="100%" height={160}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="task" fill="#16a34a" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

        </section>

        {/* Absensi + Project */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">

          {/* Absensi */}
          <Card className="shadow h-full">
            <CardContent className="p-3 h-full flex flex-col">
              <h2 className="text-sm font-bold text-gray-700 mb-3">
                Absensi Harian
              </h2>
              <div
                className="overflow-y-auto flex-1"
                style={{ maxHeight: "calc(100vh - 200px)" }} // adjust sesuai header
              >
                <table className="w-full text-sm border-collapse">
                  <thead>
                    <tr className="bg-gray-100 text-left text-gray-600 sticky top-0">
                      <th className="px-2 py-2">Hari</th>
                      <th className="px-2 py-2">Tanggal</th>
                      <th className="px-2 py-2">Masuk</th>
                      <th className="px-2 py-2">Keluar</th>
                      <th className="px-2 py-2">Status</th>
                      <th className="px-2 py-2">Approval</th>
                    </tr>
                  </thead>
                  <tbody>
                    {absensi.map((a, i) => (
                      <tr
                        key={i}
                        className="border-b last:border-0 hover:bg-gray-50"
                      >
                        <td className="px-2 py-2">{a.hari}</td>
                        <td className="px-2 py-2">{a.tanggal}</td>
                        <td className="px-2 py-2">{a.masuk}</td>
                        <td className="px-2 py-2">{a.keluar}</td>
                        <td>
                          <span
                            className={`px-2 py-1 text-xs rounded-full font-semibold ${a.status === "Hadir"
                                ? "bg-green-100 text-green-600"
                                : "bg-red-100 text-red-600"
                              }`}
                          >
                            {a.status}
                          </span>
                        </td>
                        <td>
                          {a.approval === "Approved" ? (
                            <span className="flex items-center text-green-600 text-xs font-semibold">
                              <Check className="w-4 h-4 mr-1" /> Approved
                            </span>
                          ) : (
                            <span className="flex items-center text-yellow-600 text-xs font-semibold">
                              <Clock className="w-4 h-4 mr-1" /> Waiting
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Project */}
          <Card className="shadow h-full">
            <CardContent className="p-3 h-full flex flex-col">
              <h2 className="text-sm font-bold text-gray-700 mb-3">
                Project Assignment
              </h2>

              {/* Scrollable List */}
              <div
                className="space-y-3 overflow-y-auto flex-1 pr-1"
                style={{ maxHeight: "calc(100vh - 200px)" }}
              >
                {projects.map((p, i) => (
                  <div
                    key={i}
                    className="p-3 flex items-center justify-between rounded bg-gray-50 border hover:bg-green-50 transition"
                  >
                    <div>
                      <p className="font-semibold text-green-700 flex items-center gap-2">
                        <Folder className="w-4 h-4 text-purple-600" />
                        {p.nama}
                      </p>
                      <p className="text-xs text-gray-500">
                        Deadline: {p.deadline}
                      </p>
                    </div>
                    <div className="flex items-center text-xs text-gray-600 gap-1">
                      <Users className="w-4 h-4 text-blue-500" />
                      {p.anggota} anggota
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>
      </div>

      {/* Right Sidebar */}
      <aside className="w-64 bg-white border-l p-5 shadow flex flex-col items-center">
        <img
          src="https://i.pravatar.cc/100"
          alt="User Avatar"
          className="w-16 h-16 rounded-full mb-3"
        />
        <h3 className="font-bold text-gray-800 flex items-center gap-1">
          <Briefcase className="w-4 h-4 text-green-600" /> Andi Karna
        </h3>
        <p className="text-xs text-gray-500 flex items-center gap-1">
          <UserCheck className="w-3 h-3 text-blue-500" /> Frontend Developer
        </p>
        <p className="text-[11px] text-gray-400 mb-4 flex items-center gap-1">
          <Mail className="w-3 h-3 text-gray-400" /> andi@example.com
        </p>

        {/* Info Card */}
        <div className="w-full space-y-2 mb-4">
          <Card className="shadow">
            <CardContent className="p-2 flex justify-between items-center">
              <p className="text-xs text-gray-500">Total Task</p>
              <p className="font-bold text-green-600 text-lg">128</p>
            </CardContent>
          </Card>
          <Card className="shadow">
            <CardContent className="p-2 flex justify-between items-center">
              <p className="text-xs text-gray-500">Project Aktif</p>
              <p className="font-bold text-green-600 text-lg">5</p>
            </CardContent>
          </Card>
        </div>

        {/* Jadwal Meeting */}
        <div className="w-full">
          <h4 className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-1">
            <Calendar className="w-4 h-4 text-purple-600" /> Jadwal Meeting
          </h4>
          <div className="space-y-2">
            {meetings.map((m, i) => (
              <div
                key={i}
                className="p-2 rounded bg-gray-50 border hover:bg-purple-50 transition"
              >
                <p className="font-semibold text-gray-700 text-xs">{m.title}</p>
                <p className="text-[11px] text-gray-500">
                  {m.date} • {m.time}
                </p>
              </div>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
