import { useEffect, useState } from "react";
import { getAllUsers, type UserSummary } from "../service/authService";
import { Link } from "react-router-dom";

const AllUsers = () => {
  const [users, setUsers] = useState<UserSummary[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadUsers = async () => {
      setIsLoading(true);
      try {
        const allUsers = await getAllUsers();
        console.log("All users fetched successfully:", allUsers);
        setUsers(allUsers);
        setIsLoading(false);
      } catch (requestError) {
        setIsLoading(false);
        console.log(requestError);
      }
    };
    loadUsers();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-12">
      <section className="mx-auto w-full max-w-3xl rounded-xl bg-white p-6 shadow-md sm:p-8">
        <h1 className="text-3xl font-bold text-gray-900">All Users</h1>
        <p className="mt-2 text-gray-600">
          Browse usernames and email addresses for registered users.
        </p>
        {isLoading ? (
          <p className="text-green-600 text-2xl">Loading ...</p>
        ) : (
          <div className="">
            {users.length === 0 ? (
              <p className="mt-8 text-gray-600">No users found.</p>
            ) : (
              <div className="mt-8 divide-y divide-gray-200">
                {users.map((user) => (
                  <Link
                    to={`/profile/${user._id}`}
                    key={user._id}
                    className="grid gap-2 py-4 sm:grid-cols-2 sm:gap-6"
                  >
                    <div>
                      <h2 className="text-sm font-medium text-gray-500">
                        Username
                      </h2>
                      <p className="mt-1 break-words text-gray-900">
                        {user.username}
                      </p>
                    </div>
                    <div>
                      <h2 className="text-sm font-medium text-gray-500">
                        Email
                      </h2>
                      <p className="mt-1 break-words text-gray-900">
                        {user.email}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        )}
      </section>
    </main>
  );
};

export default AllUsers;
