import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import bgOrnament from "../../assets/bg_ornament.jpg";
import DTProfile from "../../assets/DT_profile.png";
import Modal from "../../components/modal";
import '@fortawesome/fontawesome-free/css/all.min.css';
import "virtual:windi.css";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const [modalType, setModalType] = useState<"success" | "error">("success");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Validasi sederhana
    if (formData.password !== formData.confirmPassword) {
      setModalType("error");
      setModalMessage("Password dan konfirmasi password tidak cocok");
      setModalOpen(true);
      setLoading(false);
      return;
    }

    if (formData.password.length < 8) {
      setModalType("error");
      setModalMessage("Password harus minimal 8 karakter");
      setModalOpen(true);
      setLoading(false);
      return;
    }

    const endpoint = import.meta.env.VITE_BASE_API_URL;
    const url = `${endpoint.replace(/\/$/, "")}/api/register`;

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          password: formData.password,
          confirmPassword: formData.confirmPassword,

        }),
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
        setModalType("success");
        setModalMessage(data.message);
        setModalOpen(true);
        setTimeout(() => {
          setModalOpen(false);
          navigate("/");
        }, 5000);
      } else if (res.status === 400) {
        setModalType("error");
        setModalMessage(data.message);
        setModalOpen(true);
      } else {
        setModalType("error");
        setModalMessage(`Terjadi error: ${res.status}\n${data.message || JSON.stringify(data)}`);
        setModalOpen(true);
      }
    } catch (err) {
      setModalType("error");
      setModalMessage("Registrasi gagal: " + err);
      setModalOpen(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gradient-to-br from-blue-50 to-blue-100 dark:from-gray-900 dark:to-gray-800">
      {/* Left Section */}
      <div className="hidden md:flex flex-col justify-center items-start w-1/2 px-16 bg-gradient-to-br from-blue-700 via-blue-500 to-blue-900 text-white relative">
        <img
          src={DTProfile}
          alt="Daily Task Icon"
          className="mb-6 w-30 h-30 rounded-full shadow-lg border-2 border-white object-cover"
        />
        <h1 className="text-4xl font-extrabold mb-4">Daily Task</h1>
        <p className="text-lg opacity-90">Smart task management for modern teams 🚀</p>

        <div className="mt-10 space-y-6">
          <div className="flex items-center">
            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white mr-4">
              <i className="fas fa-check"></i>
            </div>
            <p>Organize your tasks efficiently</p>
          </div>

          <div className="flex items-center">
            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white mr-4">
              <i className="fas fa-users"></i>
            </div>
            <p>Collaborate with your team</p>
          </div>

          <div className="flex items-center">
            <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white mr-4">
              <i className="fas fa-chart-line"></i>
            </div>
            <p>Track your productivity</p>
          </div>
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
            <div className="mx-auto mb-3 h-14 w-14 rounded-full bg-blue-600 flex items-center justify-center text-white text-xl font-bold shadow-md">
              <i className="fas fa-user-plus"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Create Account</h2>
            <p className="text-sm text-gray-500 dark:text-gray-400">Sign up to get started with Daily Task</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">First Name</label>
                <input
                  type="text"
                  name="firstName"
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition"
                  value={formData.firstName}
                  onChange={handleChange}
                  placeholder="John"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition"
                  value={formData.lastName}
                  onChange={handleChange}
                  placeholder="Doe"
                  required
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
              <input
                type="email"
                name="email"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition"
                value={formData.email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
              <input
                type="password"
                name="password"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Must be at least 8 characters</p>
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-3 py-2 text-gray-700 dark:text-gray-200 bg-white dark:bg-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 py-2 font-semibold text-white shadow-md hover:bg-blue-700 hover:shadow-lg transition disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </span>
              ) : (
                "Sign Up"
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-600 dark:text-gray-400">
            Already have an account?{" "}
            <Link to="/login" className="font-medium text-blue-600 hover:underline dark:text-blue-400">Sign in</Link>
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