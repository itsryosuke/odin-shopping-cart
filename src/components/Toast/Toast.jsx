import { useEffect } from "react";
import "./Toast.css";

function Toast({ message, id, onClose }) {
  const duration = 4000;

  useEffect(() => {
    const toastTimeout = setTimeout(() => onClose(id), duration);
    return () => clearTimeout(toastTimeout);
  }, [id, onClose]);

  return (
    <div className="toast" style={{ "--duration": `${duration}ms` }}>
      <span className="toast_title">ADDED TO CART</span>
      <span className="toast_details">{message}</span>
      <div className="toast_bar_container">
        <div className="toast_bar"></div>
      </div>
    </div>
  );
}

export default Toast;
