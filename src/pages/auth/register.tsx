import { useState } from "react";
import { signIn } from "next-auth/react";
import { trpc } from "@/shared/api/index";

export default function RegisterPage() {
  const register = trpc.auth.register.useMutation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  return (
    <div className="max-w-md mx-auto mt-16">
      <h1 className="text-2xl font-bold mb-6">Регистрация</h1>

      <form
        className="space-y-4"
        onSubmit={async (e) => {
          e.preventDefault();
          if (password !== password2) return alert("Пароли не совпадают");

          await register.mutateAsync({ name, email, password });

          await signIn("credentials", {
            email,
            password,
            callbackUrl: "/",
          });
        }}
      >
        <input
          className="w-full border rounded-md h-10 px-3"
          placeholder="Имя"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="w-full border rounded-md h-10 px-3"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="w-full border rounded-md h-10 px-3"
          placeholder="Пароль"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          className="w-full border rounded-md h-10 px-3"
          placeholder="Повтор пароля"
          type="password"
          value={password2}
          onChange={(e) => setPassword2(e.target.value)}
        />

        <button
          className="w-full h-10 rounded-md bg-green-600 text-white font-semibold"
          disabled={register.isLoading}
        >
          {register.isLoading ? "Создаём..." : "Зарегистрироваться"}
        </button>

        {register.error && (
          <p className="text-sm text-red-600">{register.error.message}</p>
        )}
      </form>
    </div>
  );
}