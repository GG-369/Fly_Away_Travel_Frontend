import { useState } from "react";
import type { FormEvent } from "react";
import api from "../api";
import type { AuthTokenResponse, CurrentUser, LoginForm } from "../types";
import { getErrorMessage } from "../utils/errors";
import { saveToken } from "../utils/storage";
import Button from "../components/ui/Button";
import TextInput from "../components/ui/TextInput";

interface LoginPageProps {
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
  onLogin: (user: CurrentUser) => void;
  goToSearch: () => void;
}

function LoginPage({ onSuccess, onError, onLogin, goToSearch }: LoginPageProps) {
  const [form, setForm] = useState<LoginForm>({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.email || !form.password) {
      onError("Ingresa tu email y contraseña");
      return;
    }

    try {
      setLoading(true);

      const loginResponse = await api.post<AuthTokenResponse>(
        "/auth/login",
        form
      );

      saveToken(loginResponse.data.token);

      const userResponse = await api.get<CurrentUser>("/users/current");

      onLogin(userResponse.data);
      onSuccess("Inicio de sesión exitoso");
      goToSearch();
    } catch (error) {
      onError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 text-xl font-bold">Login</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <label className="block">
          <span className="mb-1 block font-medium">Email</span>
          <TextInput
            type="email"
            value={form.email}
            onChange={(event) =>
              setForm({ ...form, email: event.target.value })
            }
          />
        </label>

        <label className="block">
          <span className="mb-1 block font-medium">Contraseña</span>
          <TextInput
            type="password"
            value={form.password}
            onChange={(event) =>
              setForm({ ...form, password: event.target.value })
            }
          />
        </label>

        <Button type="submit" disabled={loading}>
          {loading ? "Ingresando..." : "Entrar"}
        </Button>
      </form>
    </section>
  );
}

export default LoginPage;