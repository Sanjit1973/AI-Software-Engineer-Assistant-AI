import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "../firebase";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isRegister, setIsRegister] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    if (password.length < 6) {
      alert("Password must be at least 6 characters");
      return;
    }

    try {
      if (isRegister) {
        // CREATE NEW ACCOUNT
        await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        alert("Account created successfully 🚀");
      } else {
        // LOGIN
        await signInWithEmailAndPassword(
          auth,
          email,
          password
        );

        alert("Login Successful 🚀");
      }

      navigate("/dashboard");
    } catch (error) {
      console.log(error);

      if (error.code === "auth/email-already-in-use") {
        alert("This email is already registered. Please login.");
      } else if (error.code === "auth/invalid-email") {
        alert("Please enter a valid email address.");
      } else if (error.code === "auth/weak-password") {
        alert("Password must be at least 6 characters.");
      } else if (error.code === "auth/invalid-credential") {
        alert("Invalid email or password.");
      } else {
        alert(error.message);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-8 shadow-2xl">

        {/* Logo / Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-cyan-400">
            🚀 CodePilot AI
          </h1>

          <p className="text-slate-400 mt-2">
            AI Software Engineer Assistant
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-cyan-400 text-white"
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-cyan-400 text-white"
          />

          {/* Button */}
          <button
            type="submit"
            className="w-full p-3 rounded-xl bg-cyan-500 text-black font-bold hover:bg-cyan-400 transition"
          >
            {isRegister ? "Create Account" : "Login"}
          </button>

        </form>

        {/* Switch Login/Register */}
        <div className="text-center mt-6">
          <p className="text-slate-400">
            {isRegister
              ? "Already have an account?"
              : "Don't have an account?"}
          </p>

          <button
            type="button"
            onClick={() => setIsRegister(!isRegister)}
            className="mt-2 text-cyan-400 hover:text-cyan-300 font-semibold"
          >
            {isRegister ? "Login here" : "Create an account"}
          </button>
        </div>

      </div>
    </div>
  );
};

export default Login;