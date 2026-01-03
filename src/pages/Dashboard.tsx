import { useContext, useEffect } from "react";
import AuthContext from "../contexts/AuthContext";
import { Outlet, useNavigate } from "react-router";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const user = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user?.id) navigate("/sign-in");
  }, [user?.id, navigate]);

  return (
    <div className="flex min-h-screen bg-zinc-950">
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 bg-zinc-900 border-r border-zinc-800 shrink-0">
        <Navbar />
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6 pb-20 md:pb-6">
        <Outlet />
      </div>

      {/* Mobile Bottom Navbar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-50">
        <Navbar />
      </div>
    </div>
  );
}
