import { Route, Routes } from "react-router-dom";
import React from "react";
import ProtectedRoute from "./components/ProtectedRoute";

import Navbar from "./components/Navbar";
const Home = React.lazy(() => import("./pages/HomePage"));
const Login = React.lazy(() => import("./pages/Login"));
const UserProfilePage = React.lazy(() => import("./pages/UserProfilePage"));
const Register = React.lazy(() => import("./pages/Register"));
const AllUsers = React.lazy(() => import("./pages/AllUsers"));

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/profile/:userId"
          element={
            <ProtectedRoute>
              <UserProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <AllUsers />
            </ProtectedRoute>
          }
        />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
};

export default App;
