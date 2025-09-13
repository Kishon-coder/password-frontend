import { useState } from "react";
import Alert from "../components/Alert";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [alertMsg, setAlertMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });
    const data = await res.json();
    setAlertMsg(data.message);
  };

  return (
    <div>
      {alertMsg && <Alert message={alertMsg} type="warning" onClose={() => setAlertMsg("")} />}
      <form onSubmit={handleSubmit}>
        <h2>Forgot Password</h2>
        <input
          className="form-control mb-2"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <button type="submit" className="btn btn-warning">Send Reset Link</button>
      </form>
    </div>
  );
}
