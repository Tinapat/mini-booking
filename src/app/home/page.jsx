"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status, router]);

  useEffect(() => {
    async function fetchDashboard() {
      try {
        const { data } = await axios.get("/api/dashboard");
        setDashboard(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    if (status === "authenticated") fetchDashboard();
  }, [status]);

  if (status === "loading" || loading) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <span className="loading loading-ring loading-xl"></span>
      </div>
    );
  }

  if (status === "authenticated" && session.user && dashboard) {
    return (
      <div className="min-h-screen flex flex-col bg-base-200">
        <Navbar />
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold mb-1 text-base-content">
              Welcome, {session.user.name || session.user.email}!
            </h1>
            <p className="text-gray-500 mb-6">
              Here is your dashboard overview.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              <StatCard title="Total Rooms" value={dashboard.totalRooms} />
              <StatCard title="Available" value={dashboard.availableRooms} />
              <StatCard title="Booked" value={dashboard.bookedRooms} />
              <StatCard title="Guests Today" value={dashboard.guestsToday} />
              <StatCard
                title="Pending Bookings"
                value={dashboard.pendingBookings}
              />
            </div>

            {/* Recent Bookings */}
            <div className="mt-8">
              <h2 className="text-xl font-bold mb-4 text-base-content">
                Recent Bookings
              </h2>
              <div className="overflow-x-auto">
                <table className="table w-full shadow-lg bg-base-100 rounded-box">
                  <thead>
                    <tr>
                      <th>Guest</th>
                      <th>Room</th>
                      <th>Check-in</th>
                      <th>Check-out</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dashboard.recentBookings.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="text-center text-gray-500">
                          No recent bookings.
                        </td>
                      </tr>
                    ) : (
                      dashboard.recentBookings.map((b) => (
                        <tr key={b.id}>
                          <td>{b.fullName}</td>
                          <td>
                            {b.room.name} ({b.room.type})
                          </td>
                          <td>{new Date(b.checkIn).toLocaleDateString()}</td>
                          <td>{new Date(b.checkOut).toLocaleDateString()}</td>
                          <td>
                            <span
                              className={`badge ${
                                b.status === "pending"
                                  ? "badge-warning"
                                  : b.status === "confirmed"
                                  ? "badge-success"
                                  : "badge-ghost"
                              }`}
                            >
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return null;
}

// DaisyUI Stat Card
function StatCard({ title, value }) {
  return (
    <div className="card bg-base-100 shadow">
      <div className="card-body">
        <p className="text-gray-500">{title}</p>
        <h2 className="text-2xl font-bold">{value}</h2>
      </div>
    </div>
  );
}
