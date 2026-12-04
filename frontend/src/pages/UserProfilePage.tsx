import React from "react";
import { useAuthStore } from "../store/authStore";

const UserProfilePage = () => {
  // Placeholder user data (replace with props, context, or API data)
  const { user } = useAuthStore.getState().getUserDetails();
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">
        <div className="flex flex-col items-center">
          {/* Avatar Placeholder */}
          {user ? (
            <img
              src={user.username}
              alt={`${user.username}'s avatar`}
              className="h-24 w-24 rounded-full object-cover ring-4 ring-blue-50"
            />
          ) : (
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-blue-600 ring-4 ring-blue-50">
              <svg
                className="h-12 w-12"
                fill="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            </div>
          )}

          <h2 className="mt-4 text-2xl font-bold text-gray-900">
            {user?.username}
          </h2>
          <p className="text-sm text-gray-500">{user?.email}</p>
        </div>

        <div className="mt-6 space-y-4 border-t border-gray-200 pt-6">
          <div>
            <span className="block text-sm font-medium text-gray-700">
              Username
            </span>
            <div className="mt-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-gray-900">
              {user?.username}
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-gray-700">
              Email Address
            </span>
            <div className="mt-1 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-gray-900">
              {user?.email}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
