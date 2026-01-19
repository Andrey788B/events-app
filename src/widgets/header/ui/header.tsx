import Link from "next/link";
import { signIn, signOut, useSession } from "next-auth/react";

export const Header = () => {
  const session = useSession();

  return (
    <header className="w-full flex items-center justify-between py-6">
      <Link href="/" className="flex items-center gap-3">
        <div className="w-8 h-8 rounded bg-slate-900 text-white flex items-center justify-center text-sm font-bold">
          R
        </div>
        <span className="text-lg font-semibold">Result School</span>
      </Link>

      {session.status === "authenticated" ? (
        <div className="flex items-center gap-3">


          <div className="flex items-center gap-2 px-3 h-10 rounded-full bg-slate-100">
            <div className="w-7 h-7 rounded-full bg-slate-900 text-white flex items-center justify-center text-xs font-bold">
              {session.data.user.name?.[0]?.toUpperCase()}
            </div>

            <span className="text-sm font-medium text-slate-800">
              {session.data.user.name}
            </span>
          </div>

          <button
            onClick={() => signOut()}
            className="h-10 px-6 font-semibold rounded-md bg-red-600 text-white leading-10"
          >
            Выйти
          </button>

          <Link
            href="/events/create"
            className="h-10 px-6 font-semibold rounded-md bg-green-600 text-white leading-10"
          >
            Создать событие
          </Link>
        </div>
        ) : (
          <div className="flex items-center gap-3">
            <Link
              href="/auth/signin"
              className="h-10 px-6 font-semibold rounded-md bg-slate-900 text-white leading-10"
            >
              Войти
            </Link>

            <Link
              href="/auth/register"
              className="h-10 px-6 font-semibold rounded-md bg-green-600 text-white leading-10"
            >
              Регистрация
            </Link>
          </div>
        )
      }
    </header>
  );
};
