"use client";
import { useEffect, useState } from "react";

export default function Alert({ message, onClose, duration = 3000 }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), duration);
    return () => clearTimeout(timer);
  }, [duration]);

  const handleAnimationEnd = () => {
    if (!visible && onClose) onClose();
  };

  const typeClass =
    message.status === "success"
      ? "alert-success"
      : message.status === "error"
      ? "alert-error"
      : "alert-info";

  return (
    <div className="toast toast-top toast-end">
      <div
        role="alert"
        className={`alert ${typeClass} animate__animated ${
          visible ? "animate__fadeInDown" : "animate__fadeOutUp"
        }`}
        onAnimationEnd={handleAnimationEnd}
      >
        <span>{message.message}</span>
      </div>
    </div>
  );
}
