import { useState } from "react";
import Alert from "../components/Alert";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [alertMsg, setAlertMsg] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch("http://localhost:5000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });
    const data = await res.json();
    setAlertMsg(data.message);
  };

  return (
    <div>
      {alertMsg && <Alert message={alertMsg} type="success" onClose={() => setAlertMsg("")} />}
      <form onSubmit={handleSubmit}>
        <h2>Register</h2>
        <input
          className="form-control mb-2"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
        />
        <input
          className="form-control mb-2"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
        />
        <button type="submit" className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}
