import { useState } from "react";
import { useParams } from "react-router-dom";
import Alert from "../components/Alert";

export default function ResetPassword() {
  const { token } = useParams();
  const [newPassword, setNewPassword] = useState("");
  const [alertMsg, setAlertMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`http://localhost:5000/auth/reset-password/${token}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ newPassword }),
    });
    const data = await res.json();
    setAlertMsg(data.message);
  };

  return (
    <div>
      {alertMsg && <Alert message={alertMsg} type="success" onClose={() => setAlertMsg("")} />}
      <form onSubmit={handleSubmit}>
        <h2>Reset Password</h2>
        <input
          className="form-control mb-2"
          type="password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
          placeholder="New Password"
        />
        <button type="submit" className="btn btn-danger">Reset Password</button>
      </form>
    </div>
  );
}
