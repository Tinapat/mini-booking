"use client";
import { useState } from "react";
import axios from "axios";
import Alert from "@/app/components/Alert";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("/api/auth/forget-password", { email });
      setMessage({ status: "success", message: res.data.message });
    } catch (err) {
      setMessage({
        status: "error",
        message: err.response?.data?.message || "Something went wrong",
      });
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-base-200">
      <div className="card w-full max-w-md shadow-xl bg-base-100">
        <div className="card-body">
          <h1 className="text-xl font-bold text-primary mb-2">
            Forgot Password
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="input input-bordered w-full"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn btn-primary w-full">
              Send Reset Link
            </button>
          </form>
          {message && <Alert message={message} />}
        </div>
      </div>
    </div>
  );
}
