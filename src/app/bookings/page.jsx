"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import TableCustom from "../components/TableCustom";

export default function BookingsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    id: null,
    fullName: "",
    roomId: "",
    checkIn: "",
    checkOut: "",
    status: "pending",
  });
  const [rooms, setRooms] = useState([]);

  // redirect if unauthenticated
  useEffect(() => {
    if (status === "unauthenticated") router.push("/");
  }, [status, router]);

  // fetch bookings and rooms
  useEffect(() => {
    if (status === "authenticated") {
      const fetchData = async () => {
        try {
          const [bookingsRes, roomsRes] = await Promise.all([
            axios.get("/api/bookings"),
            axios.get("/api/rooms"),
          ]);
          setBookings(bookingsRes.data);
          setRooms(roomsRes.data);
        } catch (err) {
          console.error(err);
        } finally {
          setLoading(false);
        }
      };
      fetchData();
    }
  }, [status]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate required fields
    if (!form.fullName || !form.roomId || !form.checkIn || !form.checkOut) {
      alert("Please fill all required fields");
      return;
    }

    setShowModal(false);

    try {
      const payload = {
        fullName: form.fullName,
        roomId: Number(form.roomId),
        checkIn: form.checkIn,
        checkOut: form.checkOut,
        status: form.status,
      };

      let data;
      if (form.id) {
        // update booking
        ({ data } = await axios.put("/api/bookings", {
          id: form.id,
          ...payload,
        }));
        setBookings((prev) => prev.map((b) => (b.id === data.id ? data : b)));
      } else {
        // create booking
        ({ data } = await axios.post("/api/bookings", payload));
        setBookings((prev) => [...prev, data]);
      }

      // reset form
      setForm({
        id: null,
        fullName: "",
        roomId: "",
        checkIn: "",
        checkOut: "",
        status: "pending",
      });
    } catch (err) {
      // ตรวจสอบว่าห้องถูกจองแล้ว
      if (
        err.response?.status === 409 ||
        err.response?.data?.message === "room already booked"
      ) {
        alert("This room has already been booked. Please choose another room.");
      } else {
        console.error(err);
        alert("Something went wrong. Please try again.");
      }
    }
  };

  const handleEdit = (booking) => {
    setForm({
      id: booking.id,
      fullName: booking.fullName,
      roomId: booking.roomId,
      checkIn: booking.checkIn.split("T")[0],
      checkOut: booking.checkOut.split("T")[0],
      status: booking.status,
    });
    setShowModal(true);
  };

  const handleDelete = async (booking) => {
    if (!confirm("Are you sure to delete this booking?")) return;
    try {
      await axios.delete("/api/bookings", { data: { id: booking.id } });
      setBookings((prev) => prev.filter((b) => b.id !== booking.id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete booking");
    }
  };

  const columns = [
    { header: "Guest", accessor: "fullName" },
    {
      header: "Room",
      accessor: "room",
      render: (_, row) => {
        const room = rooms.find((r) => r.id === row.roomId);
        return room ? room.name : "N/A";
      },
    },
    { header: "Check-in", accessor: "checkIn" },
    { header: "Check-out", accessor: "checkOut" },
    {
      header: "Status",
      accessor: "status",
      render: (value) => {
        let color = "badge-ghost";
        if (value === "pending") color = "badge-warning";
        if (value === "confirmed") color = "badge-success";
        if (value === "completed") color = "badge-info";
        return <span className={`badge ${color}`}>{value}</span>;
      },
    },
    {
      header: "Actions",
      accessor: "id",
      render: (_, row) => (
        <div className="space-x-2">
          <button
            className="btn btn-info btn-sm"
            onClick={() => handleEdit(row)}
          >
            Edit
          </button>
          <button
            className="btn btn-error btn-sm"
            onClick={() => handleDelete(row)}
          >
            Delete
          </button>
        </div>
      ),
    },
  ];

  if (status === "loading" || loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-ring loading-xl"></span>
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col bg-base-200">
      <Navbar />
      <div className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-base-content">Bookings</h2>
            <button
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              + New Booking
            </button>
          </div>

          <div className="overflow-x-auto">
            <TableCustom columns={columns} data={bookings} />
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">
              {form.id ? "Edit Booking" : "New Booking"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="fullName"
                placeholder="Guest Name"
                className="input input-bordered w-full"
                value={form.fullName}
                onChange={handleChange}
                required
              />
              <select
                name="roomId"
                className="select select-bordered w-full"
                value={form.roomId}
                onChange={handleChange}
                required
              >
                <option value="">Select Room</option>
                {rooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} ({room.type})
                  </option>
                ))}
              </select>
              <input
                type="date"
                name="checkIn"
                className="input input-bordered w-full"
                value={form.checkIn}
                onChange={handleChange}
                required
              />
              <input
                type="date"
                name="checkOut"
                className="input input-bordered w-full"
                value={form.checkOut}
                onChange={handleChange}
                required
              />
              <select
                name="status"
                className="select select-bordered w-full"
                value={form.status}
                onChange={handleChange}
              >
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="completed">Completed</option>
              </select>

              <div className="modal-action">
                <button
                  type="button"
                  className="btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
