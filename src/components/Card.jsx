import { useContext } from "react";
import UserContext from "../contexts/UserContext";
import { useTheme } from "../contexts/ThemeContext";
import ThemeToggle from "./ThemeToggle";
import Login from "./Login";
import Profile from "./Profile";

function Card() {
  const { user } = useContext(UserContext);
  const { theme } = useTheme();

  return (
    <div
      id="main-card"
      className="relative w-full max-w-md mx-auto overflow-hidden rounded-2xl
        bg-white/70 dark:bg-gray-900/70
        backdrop-blur-xl
        border border-white/30 dark:border-gray-700/50
        shadow-2xl shadow-purple-500/10 dark:shadow-purple-900/20
        transition-all duration-500 ease-out"
    >

      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br from-purple-400/30 to-pink-400/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-40 h-40 rounded-full bg-gradient-to-tr from-blue-400/20 to-purple-400/20 blur-3xl pointer-events-none" />


      <div className="relative px-8 pt-8 pb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-900 dark:text-white tracking-tight">
            {user ? "Welcome Back" : "Sign In"}
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {user
              ? "Your profile is ready"
              : "Enter your credentials to continue"}
          </p>
        </div>
        <ThemeToggle />
      </div>


      <div className="mx-8">
        <div className="h-px bg-gradient-to-r from-transparent via-gray-300 dark:via-gray-600 to-transparent" />
      </div>

      <div className="relative px-8 py-6">
        {user ? <Profile /> : <Login />}
      </div>


      <div className="relative px-8 pb-6">
        <p className="text-center text-xs text-gray-400 dark:text-gray-500">
          Built with{" "}
          <span className="font-medium text-purple-500 dark:text-purple-400">
            React Context API
          </span>{" "}
          &amp; Tailwind CSS
        </p>
      </div>
    </div>
  );
}

export default Card;
