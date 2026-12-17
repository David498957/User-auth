import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authStore";
import { logoutService } from "../service/authService";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const logout = useAuthStore((state) => state.logout);
  const token = useAuthStore((state) => state.getUserDetails().token);
  const handleLogout = async () => {
    try {
      const res = await logoutService();
      if (res.message === "Logout successful") {
        logout();
        window.location.href = "/";
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <header>
      <nav className="flex  justify-between bg-slate-900/50 px-8 py-5 text-white relative">
        {/*logo*/}
        <div className="text-blue-900 font-bold">
          <Link to={"/"}>UserAuth</Link>
        </div>

        {/* Navlinks for medium screen and above*/}
        <div className="hidden sm:flex">
          <ul className="flex items-center gap-8">
            <li className="cursor-pointer hover:text-blue-500">
              <Link to={"/"}>Home</Link>
            </li>
            {!token && (
              <>
                <li className="cursor-pointer hover:text-blue-500">
                  <Link to={"/login"}>Login</Link>
                </li>
                <li className="cursor-pointer hover:text-blue-500">
                  <Link to={"/register"}>Register</Link>
                </li>{" "}
              </>
            )}

            {token && (
              <>
                <li className="cursor-pointer hover:text-blue-500">
                  <Link to={"/profile"}>Profile</Link>
                </li>
                <li className="cursor-pointer hover:text-blue-500">
                  <Link to={"/users"}>All Users</Link>
                </li>
              </>
            )}
          </ul>
          {token && (
            <button
              className="  ml-3 cursor-pointer hover:text-red-400 text-red-600"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}
        </div>
        {/* mobile control */}
        <div
          onClick={() => setIsOpen((prev) => !prev)}
          className="absolute right-5 sm:hidden"
        >
          {isOpen ? (
            <X className="text-white cursor-pointer" />
          ) : (
            <Menu className="text-white cursor-pointer" />
          )}
        </div>
        {/* nav links for extra small to small screen */}

        {isOpen && (
          <div className="sm:hidden  mt-10 ">
            <ul className="flex flex-col items-center gap-4">
              <li className="cursor-pointer hover:text-blue-500">
                <Link to={"/"}>Home</Link>
              </li>
              {!token && (
                <>
                  <li className="cursor-pointer hover:text-blue-500">
                    <Link to={"/login"}>Login</Link>
                  </li>
                  <li className="cursor-pointer hover:text-blue-500">
                    <Link to={"/register"}>Register</Link>
                  </li>
                </>
              )}

              {token && (
                <>
                  <li className="cursor-pointer hover:text-blue-500">
                    <Link to={"/profile"}>Profile</Link>
                  </li>
                  <li className="cursor-pointer hover:text-blue-500">
                    <Link to={"/users"}>All Users</Link>
                  </li>
                </>
              )}
            </ul>
            {token && (
              <button
                className=" cursor-pointer hover:text-red-400 text-red-600 mt-2"
                onClick={handleLogout}
              >
                Logout
              </button>
            )}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
