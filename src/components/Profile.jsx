import React, { useContext } from "react";
import UserContext from "../contexts/UserContext";

function Profile() {
  const { user, setUser } = useContext(UserContext);

  if (!user) {
    return (
      <div id="profile-guest" className="text-center py-6 space-y-3">
        <div className="w-16 h-16 mx-auto rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
          <svg
            className="w-8 h-8 text-gray-400 dark:text-gray-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
            />
          </svg>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Please sign in to view your profile
        </p>
      </div>
    );
  }

  const initial = user.username.charAt(0).toUpperCase();

  return (
    <div id="profile-user" className="text-center py-6 space-y-4">
      {/* Avatar */}
      <div className="relative inline-block">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
          <span className="text-2xl font-bold text-white">{initial}</span>
        </div>
        {/* Online indicator */}
        <span className="absolute bottom-0.5 right-0.5 w-4 h-4 bg-emerald-400 border-2 border-white dark:border-gray-900 rounded-full" />
      </div>

      {/* User info */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
          {user.username}
        </h3>
        <span className="inline-flex items-center gap-1.5 mt-1 px-3 py-1 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Active now
        </span>
      </div>

      {/* Logout */}
      <button
        id="logout-btn"
        onClick={() => setUser(null)}
        className="mt-2 px-5 py-2 rounded-lg text-sm font-medium cursor-pointer
          text-red-500 dark:text-red-400
          bg-red-50 dark:bg-red-900/20
          hover:bg-red-100 dark:hover:bg-red-900/30
          border border-red-200 dark:border-red-800/50
          transition-all duration-300"
      >
        Sign Out
      </button>
    </div>
  );
}

export default Profile;
