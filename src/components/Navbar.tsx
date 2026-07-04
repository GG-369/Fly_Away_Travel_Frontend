import type { CurrentUser, Page } from "../types";

interface NavbarProps {
  page: Page;
  user: CurrentUser | null;
  isAuthenticated: boolean;
  onNavigate: (page: Page) => void;
  onLogout: () => void;
}

function Navbar({ user, isAuthenticated, onNavigate, onLogout }: NavbarProps) {
  return (
    <nav className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-white p-4 shadow">
      <div>
        <h1 className="text-2xl font-bold text-blue-700">Fly Away</h1>
        <p className="text-sm text-slate-500">Sistema de reserva de vuelos</p>
        {user && (
          <p className="mt-1 text-sm text-slate-600">
            Usuario: <strong>{user.username}</strong>
          </p>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {!isAuthenticated && (
          <>
            <button
              className="rounded-lg border border-slate-300 px-4 py-2 font-semibold hover:bg-slate-100"
              onClick={() => onNavigate("register")}
            >
              Registro
            </button>
            <button
              className="rounded-lg border border-slate-300 px-4 py-2 font-semibold hover:bg-slate-100"
              onClick={() => onNavigate("login")}
            >
              Login
            </button>
          </>
        )}

        <button
          className="rounded-lg border border-slate-300 px-4 py-2 font-semibold hover:bg-slate-100"
          onClick={() => onNavigate("search")}
        >
          Buscar vuelos
        </button>

        {isAuthenticated && (
          <>
            <button
              className="rounded-lg border border-slate-300 px-4 py-2 font-semibold hover:bg-slate-100"
              onClick={() => onNavigate("bookings")}
            >
              Mis reservas
            </button>
            <button
              className="rounded-lg border border-slate-300 px-4 py-2 font-semibold hover:bg-slate-100"
              onClick={onLogout}
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;