import { useState } from "react";
import type { FormEvent } from "react";
import api from "../api";
import type { NewIdResponse, RegisterForm } from "../types";
import { getErrorMessage } from "../utils/errors";
import Button from "../components/ui/Button";
import TextInput from "../components/ui/TextInput";

interface RegisterPageProps {
  onSuccess: (message: string) => void;
  onError: (message: string) => void;
  goToLogin: () => void;
}

function RegisterPage({ onSuccess, onError, goToLogin }: RegisterPageProps) {
  const [form, setForm] = useState<RegisterForm>({
    email: "",
    firstName: "",
    lastName: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.email || !form.firstName || !form.lastName || !form.password) {
      onError("Por favor completa todos los campos");
      return;
    }

    try {
      setLoading(true);

      await api.post<NewIdResponse>("/users/register", form);

      onSuccess("Usuario registrado con éxito. Ahora inicia sesión.");
      goToLogin();
    } catch (error) {
      onError(getErrorMessage(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="mx-auto max-w-md rounded-xl bg-white p-6 shadow">
      <h2 className="mb-4 text-xl font-bold">Registrar Usuario</h2>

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
          <span className="mb-1 block font-medium">Nombre</span>
          <TextInput
            placeholder="Ana"
            value={form.firstName}
            onChange={(event) =>
              setForm({ ...form, firstName: event.target.value })
            }
          />
        </label>

        <label className="block">
          <span className="mb-1 block font-medium">Apellido</span>
          <TextInput
            placeholder="Sanchez"
            value={form.lastName}
            onChange={(event) =>
              setForm({ ...form, lastName: event.target.value })
            }
          />
        </label>

        <label className="block">
          <span className="mb-1 block font-medium">Contraseña</span>
          <TextInput
            type="password"
            placeholder="Password1"
            value={form.password}
            onChange={(event) =>
              setForm({ ...form, password: event.target.value })
            }
          />
        </label>

        <Button type="submit" disabled={loading}>
          {loading ? "Registrando..." : "Registrar"}
        </Button>
      </form>
    </section>
  );
}

export default RegisterPage;