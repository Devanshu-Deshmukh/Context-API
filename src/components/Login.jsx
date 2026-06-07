import React, { useContext, useState } from "react";
import UserContext from "../contexts/UserContext";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { setUser } = useContext(UserContext);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim() && password.trim()) {
      setUser({ username, password });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <label
          htmlFor="username-input"
          className="block text-sm font-medium text-gray-600 dark:text-gray-400 text-left"
        >
          Username
        </label>
        <div className="relative group">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-sm opacity-0 group-focus-within:opacity-100 transition-opacity duration-300" />
          <input
            id="username-input"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Enter your username"
            className="relative w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="password-input"
          className="block text-sm font-medium text-gray-600 dark:text-gray-400 text-left"
        >
          Password
        </label>
        <div className="relative group">
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20 blur-sm opacity-0 group-focus-within:opacity-100 transition-opacity duration-300" />
          <input
            id="password-input"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter your password"
            className="relative w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 transition-all duration-300"
          />
        </div>
      </div>

      <button
        id="login-submit-btn"
        type="submit"
        className="w-full py-3 px-6 rounded-xl font-semibold text-white cursor-pointer
          bg-gradient-to-r from-purple-600 to-pink-500
          hover:from-purple-500 hover:to-pink-400
          active:scale-[0.98]
          shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40
          transition-all duration-300 ease-out"
      >
        Sign In
      </button>
    </form>
  );
}

export default Login;
