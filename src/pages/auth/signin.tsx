import { signIn } from "next-auth/react";
import { useState } from "react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        signIn("credentials", { email, password, callbackUrl: "/" });
      }}
      className="max-w-md mx-auto mt-20 space-y-4"
    >
      <h1 className="text-2xl font-bold">Вход</h1>

      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Пароль" onChange={e => setPassword(e.target.value)} />

      <button>Войти</button>
    </form>
  );
}
