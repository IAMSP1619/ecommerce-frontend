import { useState } from "react";
import axios from "axios";

export default function Login() {

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  


  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await onLogin(username, password);
    } catch (err) {
      setError("Username or Password does not match");  
    }

    const res = await axios.post(
      "http://localhost:8086/api/auth/login",
      {
        username,
        password,
      }
    );

    localStorage.setItem("token", res.data.token);

    // reload app to switch to products page
    window.location.reload();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-xl shadow w-80"
      >
        <h2 className="text-xl font-bold text-center mb-4">
          🔐 Login
        </h2>

        <input
          placeholder="Username"
          className="border p-2 w-full mb-3"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="bg-blue-600 text-white w-full py-2 rounded">
          Login
        </button>
        {error && <p className="text-red-600 mt-2 text-center">{error}</p>}

      </form>
    </div>
  );
}
