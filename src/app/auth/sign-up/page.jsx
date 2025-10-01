"use client";
import Alert from "@/app/components/Alert";
import axios from "axios";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUp() {
  const [user, serUser] = useState(null);
  const [message, setMessage] = useState(null);
  const router = useRouter();

  const onChange = (e) => {
    const { name, value } = e.target;
    console.log("name", name);
    console.log("value", value);
    serUser((p) => ({ ...p, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    if (user?.password !== user?.confirmPassword) {
      setMessage({ status: "error", message: "Passwords don't match" });
      return;
    }

    try {
      const res = await axios.post("/api/auth/sign-up", user);

      // ใช้ object เพื่อให้ Alert รู้ status
      setMessage({
        status: res.data.success ? "success" : "error",
        message: res.data.message,
      });

      // redirect เฉพาะเมื่อ success
      if (res.data.success) {
        setTimeout(() => {
          router.push("/"); // ไปหน้า root
        }, 2000); // รอ 2 วินาทีให้ alert แสดง
      }
    } catch (err) {
      setMessage({
        status: "error",
        message: err.response?.data?.message || "Something went wrong",
      });
    }
  };

  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      setMessage(null);
    }, 3000);

    return () => clearTimeout(timer);
  }, [message]);

  return (
    <div className="flex h-screen items-center justify-center bg-base-200">
      <div className="card w-full max-w-md shadow-xl bg-base-100">
        <div className="card-body">
          <h1 className="text-4xl font-bold text-center text-primary">
            Hotel+
          </h1>
          <h2 className="text-xl font-semibold  mt-2 mb-2">Create Account</h2>

          <form onSubmit={onSubmit} className="space-y-4">
            {/* Name */}
            <div className="form-control">
              <label htmlFor="name" className="label mb-2">
                <span className="label-text">Full Name</span>
              </label>
              <input
                name="name"
                type="text"
                placeholder="John Doe"
                className="input input-bordered w-full"
                required
                onChange={onChange}
              />
            </div>

            {/* Email */}
            <div className="form-control">
              <label htmlFor="email" className="label mb-2">
                <span className="label-text">Email</span>
              </label>
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                className="input input-bordered w-full"
                required
                onChange={onChange}
              />
            </div>

            {/* Password */}
            <div className="form-control">
              <label htmlFor="password" className="label mb-2">
                <span className="label-text">Password</span>
              </label>
              <input
                name="password"
                type="password"
                placeholder="••••••••"
                className="input input-bordered w-full"
                required
                onChange={onChange}
              />
            </div>

            {/* Confirm Password */}
            <div className="form-control">
              <label htmlFor="confirmPassword" className="label mb-2">
                <span className="label-text">Confirm Password</span>
              </label>
              <input
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                className="input input-bordered w-full"
                required
                onChange={onChange}
              />
            </div>

            {/* Submit Button */}
            <button type="submit" className="btn btn-primary w-full">
              Sign Up
            </button>
          </form>

          {/* Divider */}
          <div className="divider">OR</div>

          {/* Footer */}
          <p className="text-center text-sm ">
            Already have an account?{" "}
            <a href="/" className="link link-primary">
              Sign In
            </a>
          </p>
        </div>
      </div>
      {message && <Alert message={message} />}
    </div>
  );
}
