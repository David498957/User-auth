import React from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const HomePage = () => {
  // Placeholder user data (replace with auth context or state)
  const user = useAuthStore((state) => state.user);

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-2xl rounded-xl bg-white p-8 shadow-md">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            {user ? `Welcome back, ${user.username}!` : "Welcome back user!"}
          </h1>
          <p className="mt-2 text-gray-600">
            {user
              ? "You are signed in. Manage your profile or explore your account settings below."
              : "Sign in to access your profile or create a new account to get started."}
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {user ? (
            <>
              <Link
                to="/profile"
                className="flex flex-col justify-between rounded-lg border border-gray-200 p-5 transition hover:border-blue-600 hover:shadow-sm"
              >
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Your Profile
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    View your username, email address, and account details.
                  </p>
                </div>
                <span className="mt-4 text-sm font-medium text-blue-600">
                  Go to Profile &rarr;
                </span>
              </Link>

              <div className="flex flex-col justify-between rounded-lg border border-gray-200 bg-gray-50 p-5">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Account Status
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Signed in as{" "}
                    <span className="font-medium text-gray-800">
                      {user.email}
                    </span>
                  </p>
                </div>
                <span className="mt-4 inline-flex w-fit items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">
                  Active
                </span>
              </div>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="flex flex-col justify-between rounded-lg border border-gray-200 p-5 transition hover:border-blue-600 hover:shadow-sm"
              >
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Sign In
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    Already have an account? Log in to access your profile.
                  </p>
                </div>
                <span className="mt-4 text-sm font-medium text-blue-600">
                  Login &rarr;
                </span>
              </Link>

              <Link
                to="/register"
                className="flex flex-col justify-between rounded-lg border border-gray-200 p-5 transition hover:border-blue-600 hover:shadow-sm"
              >
                <div>
                  <h2 className="text-lg font-semibold text-gray-900">
                    Create Account
                  </h2>
                  <p className="mt-1 text-sm text-gray-500">
                    New here? Register for an account in seconds.
                  </p>
                </div>
                <span className="mt-4 text-sm font-medium text-blue-600">
                  Register &rarr;
                </span>
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default HomePage;
