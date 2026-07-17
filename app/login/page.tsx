import { LoginForm } from "./login-form";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ redirectTo?: string }>;
}) {
  const { redirectTo } = await searchParams;

  return (
    <div className="flex flex-1 items-center justify-center bg-pink-50 px-4 py-12 dark:bg-rose-950">
      <div className="w-full max-w-sm rounded-2xl border border-pink-100 bg-white p-6 shadow-sm sm:p-8 dark:border-pink-900 dark:bg-rose-950">
        <div className="mb-6 flex flex-col items-center gap-1 text-center">
          <span
            className="mb-2 flex h-10 w-10 items-center justify-center rounded-xl bg-pink-600 text-lg font-bold text-white dark:bg-pink-500 dark:text-rose-950"
            aria-hidden="true"
          >
            J
          </span>
          <h1 className="text-2xl font-semibold tracking-tight text-rose-950 dark:text-pink-50">
            Welcome back
          </h1>
          <p className="text-sm text-rose-600 dark:text-pink-300">
            Sign in to keep tracking your job applications.
          </p>
        </div>
        <LoginForm redirectTo={redirectTo} />
      </div>
    </div>
  );
}
