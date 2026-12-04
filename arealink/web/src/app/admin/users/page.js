"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import AdminNavbar from "@/components/AdminNavbar";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function AdminUsersPage() {
  const router = useRouter();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  // Professional Delete State
  const [confirmingDelete, setConfirmingDelete] = useState(null); // Stores user object

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData || JSON.parse(userData).role !== "admin") {
      router.push("/auth/login");
      return;
    }
    fetchUsers();
  }, [router]);

  const fetchUsers = async () => {
    try {
      const token = localStorage.getItem("token");
      
      // Check if token exists
      if (!token) {
        toast.error("Please login again");
        router.push("/auth/login");
        return;
      }

      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const response = await fetch(`${API_URL}/admin/users`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      const data = await response.json();
      
      if (response.ok && data.success) {
        setUsers(data.users);
      } else {
        // Check if it's an authentication error
        if (response.status === 401 && (data.message?.includes("token") || data.message?.includes("Token"))) {
          toast.error("Session expired. Please login again.");
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          router.push("/auth/login");
        } else {
          toast.error(data.message || "Failed to load users");
        }
      }
    } catch (error) {
      console.error("Fetch users error:", error);
      toast.error("Network error");
    } finally {
      setLoading(false);
    }
  };

  const executeDelete = async () => {
    if (!confirmingDelete) return;

    try {
      const token = localStorage.getItem("token");
      
      // Check if token exists
      if (!token) {
        toast.error("Please login again");
        router.push("/auth/login");
        return;
      }

      const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
      const response = await fetch(
        `${API_URL}/admin/users/${confirmingDelete._id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        },
      );

      const data = await response.json();

      if (response.ok && data.success) {
        setUsers(users.filter((u) => u._id !== confirmingDelete._id));
        toast.success(data.message || "Account permanently removed");
      } else {
        // Check if it's an authentication error
        if (response.status === 401 && (data.message?.includes("token") || data.message?.includes("Token"))) {
          toast.error("Session expired. Please login again.");
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          router.push("/auth/login");
        } else {
          toast.error(data.message || "Action failed");
        }
      }
    } catch (error) {
      console.error("Delete error:", error);
      toast.error("Network error");
    } finally {
      setConfirmingDelete(null);
    }
  };

  const filteredUsers =
    filter === "all" ? users : users.filter((u) => u.role === filter);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100">
      <AdminNavbar />
      <ToastContainer theme="dark" position="bottom-right" />

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-3xl font-bold">User Management</h1>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="px-4 py-2 border border-gray-700 rounded-lg bg-gray-800 text-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All Roles</option>
            <option value="donor">Donors</option>
            <option value="ngo">NGOs</option>
          </select>
        </div>

        <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden border border-gray-700">
          <table className="w-full">
            <thead className="bg-gray-950/50">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                  User / Organization
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                  Role
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-400">
                  Joined
                </th>
                <th className="px-6 py-4 text-center text-sm font-semibold text-gray-400">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-700">
              {filteredUsers.map((user) => (
                <tr
                  key={user._id}
                  className="hover:bg-gray-700/30 transition-colors"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      {/* Profile Picture */}
                      {user.profilePicture ? (
                        <img
                          src={user.profilePicture}
                          alt="Profile"
                          className="w-9 h-9 rounded-full object-cover border-2 border-gray-600"
                        />
                      ) : (
                        <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-sm font-bold shadow-lg border-2 border-gray-600">
                          {(user.organizationName || user.name || "U")
                            .charAt(0)
                            .toUpperCase()}
                        </div>
                      )}
                      
                      <div>
                        <div className="text-sm font-bold text-white">
                          {user.role === "ngo"
                            ? user.organizationName
                            : user.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {user.email}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-2.5 py-1 text-[10px] font-bold rounded-full uppercase tracking-widest border ${
                        user.role === "donor"
                          ? "bg-blue-900/20 text-blue-400 border-blue-800"
                          : "bg-purple-900/20 text-purple-400 border-purple-800"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => setConfirmingDelete(user)}
                      className="text-xs font-bold text-red-500 hover:text-white hover:bg-red-600 px-4 py-2 rounded-lg border border-red-900/50 transition-all"
                    >
                      Delete Account
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* PROFESSIONAL CARD CONFIRMATION MODAL */}
      <AnimatePresence>
        {confirmingDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-gray-800 border border-gray-700 rounded-2xl p-8 max-w-md w-full shadow-2xl"
            >
              <div className="w-16 h-16 bg-red-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-red-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                  />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-center text-white mb-2">
                Confirm Deletion
              </h2>
              <p className="text-gray-400 text-center mb-8">
                Are you sure you want to delete{" "}
                <span className="text-white font-semibold">
                  "{confirmingDelete.name || confirmingDelete.organizationName}"
                </span>
                ? This action is permanent and cannot be undone.
              </p>
              <div className="flex gap-4">
                <button
                  onClick={() => setConfirmingDelete(null)}
                  className="flex-1 px-4 py-3 bg-gray-700 hover:bg-gray-600 rounded-xl font-bold transition"
                >
                  No, Keep it
                </button>
                <button
                  onClick={executeDelete}
                  className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-500 rounded-xl font-bold text-white transition shadow-lg shadow-red-900/20"
                >
                  Yes, Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
