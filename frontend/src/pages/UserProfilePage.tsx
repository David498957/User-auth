import { useEffect, useState } from "react";

import {
  getUserDetailsService,
  deleteUserService,
  type UserDetails,
  type EditPayload,
  editUserService,
} from "../service/authService";
import { useNavigate, useParams } from "react-router-dom";
import { Trash, Pencil } from "lucide-react";

const UserProfilePage = () => {
  const navigate = useNavigate();
  const [isUpdating, setIsUpdating] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const { userId } = useParams<{ userId: string }>();
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<UserDetails | null>(null);

  const [updatedUser, setUpdatedUser] = useState<EditPayload>({
    email: "",
    username: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUpdatedUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleDeleteUser = async (id: string) => {
    try {
      await deleteUserService(id);
      navigate("/users");
    } catch (error) {
      console.error("Error deleting user:", error);
    }
  };
  const handleUpdateUser = async (id: string) => {
    setIsUpdating(true);
    try {
      await editUserService(id, updatedUser);
      setEditMode(false);
      setIsUpdating(false);
      // Optionally, you can refetch the user details to reflect the changes
      handleFetchUserDetails(id);
    } catch (error) {
      console.error("Error updating user:", error);
      setIsUpdating(false);
    }
  };

  const handleFetchUserDetails = async (id: string) => {
    setIsLoading(true);
    try {
      const response = await getUserDetailsService(id);
      setUser(response.user);
      setIsLoading(false);
    } catch (error) {
      console.error("Error fetching user details:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (userId) {
      handleFetchUserDetails(userId);
    }
  }, [userId]);
  if (isLoading) {
    return <p className="text-green-600 text-2xl">Loading user details...</p>;
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-md">
        <div className="flex flex-col items-center">
          {/* Avatar Placeholder */}
          <div
            className="flex h-24 w-24 items-center justify-center rounded-full bg-blue-100 text-blue-600 ring-4 ring-blue-50"
            aria-label={user ? `${user.username}'s avatar` : "User avatar"}
          >
            <svg
              className="h-12 w-12"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
            </svg>
          </div>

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
          {editMode && (
            <div className="w-full space-y-4">
              <div className=" w-full">
                <input
                  type="text"
                  value={updatedUser.username}
                  onChange={handleChange}
                  name="username"
                  className="border border-gray-200 bg-gray-50 px-3 py-2 text-gray-900 w-full"
                />
              </div>
              <div className=" w-full">
                <input
                  type="email"
                  value={updatedUser.email}
                  onChange={handleChange}
                  name="email"
                  className="border border-gray-200 bg-gray-50 px-3 py-2 text-gray-900 w-full"
                />
              </div>
              <div className="">
                <button
                  className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
                  onClick={() => handleUpdateUser(userId!)}
                  disabled={isUpdating}
                >
                  {isUpdating ? "Updating..." : "Update"}
                </button>
              </div>
            </div>
          )}
          <div className="flex justify-between mt-4">
            <Trash
              className="h-5 w-5 text-red-600 cursor-pointer"
              onClick={() => handleDeleteUser(userId!)}
            />
            {!editMode ? (
              <Pencil
                className="h-5 w-5 text-blue-600 cursor-pointer"
                onClick={() => {
                  if (user) {
                    setUpdatedUser({
                      username: user.username,
                      email: user.email,
                    });
                    setEditMode(true);
                  }
                }}
              />
            ) : (
              <button
                className="text-blue-500 cursor-pointer"
                onClick={() => setEditMode((prev) => !prev)}
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
