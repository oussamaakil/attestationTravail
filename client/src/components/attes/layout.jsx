import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "@/store/auth-slice";
import { Outlet, useNavigate } from "react-router-dom";

function AttesLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap(); // déclenche la thunk logout
      navigate("/auth/login"); // redirection vers login
    } catch (error) {
      console.error("Erreur logout :", error);
    }
  };

  return (
    <div className="flex flex-col bg-white overflow-hidden">
      <header className="flex justify-between items-center p-4 bg-gray-100">
        <h1>Attestation Dashboard</h1>
        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        >
          Logout
        </button>
      </header>

      <main className="flex flex-col w-full">
        <Outlet />
      </main>
    </div>
  );
}

export default AttesLayout;
