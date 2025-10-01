"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Alert from "./components/Alert";

export default function SignIn() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (result?.error) {
        setMessage({
          status: "error",
          message: "Invalid email or password",
        });
      } else {
        setMessage({
          status: "success",
          message: "Login successful!",
        });
        setTimeout(() => {
          router.push("/home");
        }, 1500);
      }
    } catch (error) {
      setMessage({
        status: "error",
        message: "Something went wrong",
      });
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-base-200">
      <div className="card w-full max-w-md shadow-xl bg-base-100">
        <div className="card-body">
          <h1 className="text-4xl font-bold  text-primary">Hotel+</h1>
          <h2 className="text-xl font-semibold mt-2 mb-2">Sign In</h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div className="form-control">
              <label htmlFor="email" className="label mb-2">
                <span className="label-text">Email</span>
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="input input-bordered w-full"
              />
            </div>

            {/* Password */}
            <div className="form-control">
              <label htmlFor="password" className="label mb-2">
                <span className="label-text">Password</span>
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="input input-bordered w-full"
              />
              <label className="label mt-4">
                <a
                  href="/auth/forget-password"
                  className="label-text-alt link link-hover"
                >
                  Forgot password?
                </a>
              </label>
            </div>

            {/* Button */}
            <button className="btn btn-primary w-full" type="submit">
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="divider">OR</div>

          {/* Footer */}
          <p className="text-center text-sm">
            Don’t have an account?{" "}
            <a href="/auth/sign-up" className="link link-primary">
              Sign Up
            </a>
          </p>
        </div>
      </div>
      {message && <Alert message={message} onClose={() => setMessage(null)} />}
    </div>
  );
}
