import useCurrentUser from "../../features/auth/hooks/useCurrentUser";
import { UserRound } from "lucide-react";
function Header() {
  const { data, isLoading, isError } = useCurrentUser();

  return (
    <header className="h-16 shrink-0 px-6 bg-white border-b border-slate-200 flex justify-between items-center">
      <div className="flex flex-col gap-0.5">
        <h1 className="text-xl font-semibold text-slate-900">TicketFlow</h1>
        <span className="text-xs text-slate-500">Support Management</span>
      </div>

      <div className="flex items-center gap-3">
        <span className="rounded-full bg-blue-50 p-2 text-blue-700">
          <UserRound size={20} />
        </span>

        <div className="flex flex-col">
          <span className="text-sm font-medium text-slate-800">
            {isLoading ? "Loading..." : isError ? "User" : data?.data.email}
          </span>
          <span className="text-xs text-slate-500">User</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
