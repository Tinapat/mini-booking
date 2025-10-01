"use client";
import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import axios from "axios";
import Alert from "@/app/components/Alert";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState(null);
  const searchParams = useSearchParams();
  const router = useRouter();
  const token = searchParams.get("token"); // ดึง token จาก URL

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setMessage({ status: "error", message: "Passwords don't match" });
      return;
    }

    try {
      const res = await axios.post("/api/auth/reset-password", {
        token,
        password,
      });
      setMessage({ status: "success", message: res.data.message });
      setTimeout(() => router.push("/"), 1500); // redirect login
    } catch (err) {
      setMessage({
        status: "error",
        message: err.response?.data?.message || "Something went wrong",
      });
    }
  };

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => setMessage(null), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div className="flex h-screen items-center justify-center bg-base-200">
      <div className="card w-full max-w-md shadow-xl bg-base-100">
        <div className="card-body">
          <h1 className="text-xl font-bold mb-2 text-primary">
            Reset Password
          </h1>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="password"
              placeholder="New Password"
              className="input input-bordered w-full"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <input
              type="password"
              placeholder="Confirm Password"
              className="input input-bordered w-full"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
            <button type="submit" className="btn btn-primary w-full">
              Reset Password
            </button>
          </form>
        </div>
      </div>
      {message && <Alert message={message} />}
    </div>
  );
}
