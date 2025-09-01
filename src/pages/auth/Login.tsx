import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bgOrnament from "../../assets/bg_ornament.jpg";
import DTProfile from "../../assets/DT_profile.png";
import Modal from "../../components/modal";
import "virtual:windi.css";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<"success" | "error">("success");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const endpoint = import.meta.env.VITE_BASE_API_URL;
    const url = `${endpoint.replace(/\/$/, "")}/api/login`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
        mode: "cors",
        credentials: "include",
      });

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        data = text;
      }

      if (res.status === 200) {

        localStorage.setItem("token", data.token);
        localStorage.setItem("refresh_token", data.refreshToken);

        setModalType("success");
        setModalMessage("Login berhasil! 🎉");
        setModalOpen(true);
        setTimeout(() => {
          setModalOpen(false);
          navigate("/");
        }, 3000);
      } else if (res.status === 400 || res.status === 401) {
        setModalType("error");
        setModalMessage(data.message || "Login gagal. Periksa email dan password.");
        setModalOpen(true);
      } else {
        setModalType("error");
        setModalMessage(`Terjadi error: ${res.status}\n${data.message || JSON.stringify(data)}`);
        setModalOpen(true);
      }
    } catch (err) {
      setModalType("error");
      setModalMessage("Login gagal: " + err);
      setModalOpen(true);
    }
  };

  return (
    <div
      className="flex h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      {/* Left Section */}
      <div className="hidden md:flex flex-col justify-center items-start w-1/2 px-16 bg-gradient-to-br from-blue-700 via-blue-500 to-blue-900 text-white relative"
      >
        {/* Konten utama */}
        <div className="relative z-10 flex flex-col items-start">
          <img
            src={DTProfile}
            alt="Daily Task Icon"
            className="mb-6 w-28 h-28 rounded-full shadow-lg border-2 border-white object-cover"
          />
          <h1 className="text-4xl font-extrabold mb-4 drop-shadow-lg">Daily Task</h1>
          <p className="text-lg opacity-90 mb-2">Smart task management for modern teams 🚀</p>
          <span className="text-sm opacity-70">Boost your productivity with us!</span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex flex-1 items-center justify-center p-6"
        style={{
          backgroundImage: `url(${bgOrnament})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 1,
        }}>

        <div className="w-full max-w-md rounded-2xl bg-white dark:bg-gray-900 p-8 shadow-2xl border border-gray-100 dark:border-gray-700">

          <div className="mb-8 text-center">
            <div className="mx-auto mb-3 h-14 w-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-2xl font-bold shadow-md">
              DT
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Welcome Back</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Sign in to continue to Daily Task</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <input
                type="email"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
              <input
                type="password"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex justify-between items-center text-sm">
              <a href="#" className="text-blue-600 hover:underline dark:text-blue-400">Forgot password?</a>
            </div>

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white shadow-md hover:bg-blue-700 hover:shadow-lg transition"
            >
              Sign In
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Don’t have an account?{" "}
            <a href="/register" className="font-medium text-blue-600 hover:underline dark:text-blue-400">Sign up</a>
          </p>

          <p className="mt-6 text-center text-xs text-gray-400 dark:text-gray-500">
            © {new Date().getFullYear()} Daily Task. All rights reserved.
          </p>
        </div>
      </div>

      {/* Modal Component */}
      <Modal
        isOpen={modalOpen}
        type={modalType}
        message={modalMessage}
        onClose={() => setModalOpen(false)}
      />

    </div>
  );
}
