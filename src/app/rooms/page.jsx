"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import TableCustom from "../components/TableCustom";

const columns = (handleDelete, handleEdit) => [
  { header: "Room", accessor: "id" },
  { header: "Type", accessor: "type" },
  { header: "Price", accessor: "price" },
  {
    header: "Status",
    accessor: "status",
    render: (value) => (
      <span
        className={`px-2 py-1 text-xs font-medium rounded-full ${
          value === "available"
            ? "bg-green-100 text-green-700"
            : "bg-yellow-100 text-yellow-700"
        }`}
      >
        {value}
      </span>
    ),
  },
  {
    header: "Actions",
    accessor: "id",
    render: (value, row) => (
      <div className="space-x-2">
        <button
          className="btn btn-info text-white"
          onClick={() => handleEdit(row)}
        >
          Edit
        </button>
        <button
          className="btn btn-error text-white"
          onClick={() => handleDelete(value)}
        >
          Delete
        </button>
      </div>
    ),
  },
];

export default function RoomsPage() {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    id: null,
    name: "",
    type: "",
    price: "",
    status: "available",
  });

  useEffect(() => {
    const fetchRooms = async () => {
      try {
        const { data } = await axios.get("/api/rooms");
        setRooms(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchRooms();
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowModal(false);

    try {
      const payload = { ...form, price: Number(form.price) };

      let data;
      if (form.id) {
        ({ data } = await axios.put("/api/rooms", payload));
        setRooms((prev) => prev.map((r) => (r.id === data.id ? data : r)));
      } else {
        ({ data } = await axios.post("/api/rooms", payload));
        setRooms((prev) => [...prev, data]);
      }
      setForm({ id: null, name: "", type: "", price: "", status: "available" });
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = async (v) => {
    setForm(v);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure to delete this room?")) return;
    try {
      await axios.delete("/api/rooms", { data: { id } });
      setRooms((prev) => prev.filter((r) => r.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="loading loading-ring loading-xl"></span>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-base-200">
      <Navbar />
      <div className="flex-1 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-3xl font-bold text-base-content">Rooms</h2>
            <button
              className="btn btn-primary"
              onClick={() => setShowModal(true)}
            >
              + Add Room
            </button>
          </div>

          <div className="overflow-x-auto">
            <TableCustom
              columns={columns(handleDelete, handleEdit)}
              data={rooms}
            />
          </div>
        </div>
      </div>

      {/* Modal เพิ่มห้อง */}
      {showModal && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h3 className="font-bold text-lg mb-4">Add New Room</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="Room Name"
                className="input input-bordered w-full"
                value={form.name}
                onChange={handleChange}
                required
              />
              <input
                type="text"
                name="type"
                placeholder="Room Type"
                className="input input-bordered w-full"
                value={form.type}
                onChange={handleChange}
                required
              />
              <input
                type="number"
                name="price"
                placeholder="Price"
                className="input input-bordered w-full"
                value={form.price}
                onChange={handleChange}
                required
              />
              <select
                name="status"
                className="select select-bordered w-full dropdown-bottom"
                value={form.status}
                onChange={handleChange}
              >
                <option value="available">Available</option>
                <option value="booked">Booked</option>
                <option value="unavailable">Unavailable</option>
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
