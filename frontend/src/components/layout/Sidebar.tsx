import { NavLink, useNavigate } from "react-router-dom";
import { LayoutDashboard, LogOut, Settings, Ticket } from "lucide-react";
import useLogout from "../../features/auth/hooks/useLogout";
import axios from "axios";
import type { ApiErrorResponse } from "../../features/auth/types/auth.types";

const navSharedStyles = `font-medium transition-colors flex items-center gap-3`;
const navStyles = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? `bg-blue-50 text-blue-700 rounded-lg px-3 py-2 ${navSharedStyles}`
    : `text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg px-3 py-2 ${navSharedStyles}`;

function Sidebar() {
  const navigate = useNavigate();
  const logoutMutation = useLogout();

  function handleLogout() {
    logoutMutation.mutate(undefined, {
      onSuccess: () => {
        navigate("/login");
      },
    });
  }

  const errorMessage = axios.isAxiosError<ApiErrorResponse>(
    logoutMutation.error,
  )
    ? (logoutMutation.error.response?.data.message ?? "Network error")
    : "Something went wrong";

  return (
    <aside className="flex h-full w-64 shrink-0 flex-col bg-white text-slate-800 border-r border-slate-200 p-4 ">
      <img
        src="/TicketFlowLogo.png"
        alt="TicketFlow logo"
        className="mt-6 mb-8 h-24 w-full object-contain"
      />

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        <NavLink to="/dashboard" className={navStyles}>
          <LayoutDashboard size={20} className="shrink-0" /> Dashboard
        </NavLink>

        <NavLink to="/tickets" className={navStyles}>
          <Ticket size={20} className="shrink-0" /> Tickets
        </NavLink>

        <NavLink to="/settings" className={navStyles}>
          <Settings size={20} className="shrink-0" /> Settings
        </NavLink>
      </nav>

      {/* Bottom Actions */}
      <div className="mt-auto flex flex-col gap-2 border-t border-slate-200 pt-4">
        <button
          type="button"
          onClick={handleLogout}
          disabled={logoutMutation.isPending}
          className="flex items-center gap-3 rounded-lg px-3 py-2 font-medium text-red-600 transition-colors hover:bg-red-50 hover:text-red-700 disabled:cursor-not-allowed disabled:opacity-50">
          <LogOut size={20} className="shrink-0" />
          {logoutMutation.isPending ? "Logout..." : "Logout"}
        </button>
        {logoutMutation.isError && (
          <p role="alert" className="text-xs text-red-400">
            {errorMessage}
          </p>
        )}
      </div>
    </aside>
  );
}

export default Sidebar;
