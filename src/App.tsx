import { useEffect, useState } from "react";
import api from "./api";
import type { CurrentUser, Page } from "./types";
import { getToken, removeToken } from "./utils/storage";
import Alert from "./components/ui/Alert";
import Navbar from "./components/Navbar";
import RegisterPage from "./pages/RegisterPage";
import LoginPage from "./pages/LoginPage";
import SearchPage from "./pages/SearchPage";
import BookingsPage from "./pages/BookingsPage";

function App() {
  const [page, setPage] = useState<Page>(getToken() ? "search" : "register");
  const [user, setUser] = useState<CurrentUser | null>(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const isAuthenticated = Boolean(getToken());

  function handleSuccess(newMessage: string) {
    setError("");
    setMessage(newMessage);
  }

  function handleError(newError: string) {
    setMessage("");
    setError(newError);
  }

  function handleNavigate(nextPage: Page) {
    setMessage("");
    setError("");

    if (nextPage === "bookings" && !getToken()) {
      handleError("Inicia sesión para ver tus reservas");
      setPage("login");
      return;
    }

    setPage(nextPage);
  }

  function handleLogout() {
    removeToken();
    setUser(null);
    setPage("login");
    handleSuccess("Sesión cerrada");
  }

  async function loadCurrentUser() {
    if (!getToken()) {
      return;
    }

    try {
      const response = await api.get<CurrentUser>("/users/current");
      setUser(response.data);
    } catch {
      removeToken();
      setUser(null);
      setPage("login");
    }
  }

  useEffect(() => {
    loadCurrentUser();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-6 text-slate-900">
      <section className="mx-auto max-w-6xl">
        <Navbar
          page={page}
          user={user}
          isAuthenticated={isAuthenticated}
          onNavigate={handleNavigate}
          onLogout={handleLogout}
        />

        {message && <Alert type="success" message={message} />}
        {error && <Alert type="error" message={error} />}

        {page === "register" && (
          <RegisterPage
            onSuccess={handleSuccess}
            onError={handleError}
            goToLogin={() => setPage("login")}
          />
        )}

        {page === "login" && (
          <LoginPage
            onSuccess={handleSuccess}
            onError={handleError}
            onLogin={setUser}
            goToSearch={() => setPage("search")}
          />
        )}

        {page === "search" && (
          <SearchPage
            isAuthenticated={isAuthenticated}
            onSuccess={handleSuccess}
            onError={handleError}
            goToLogin={() => setPage("login")}
          />
        )}

        {page === "bookings" && <BookingsPage onError={handleError} />}
      </section>
    </main>
  );
}

export default App;