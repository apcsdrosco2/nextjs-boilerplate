import { createClient } from "@/lib/supabase/server";
import { RequestResetForm } from "./request-form";
import { UpdatePasswordForm } from "./update-form";

export default async function ResetPasswordPage() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  const hasRecoverySession = Boolean(data.user);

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
            {hasRecoverySession ? "Set a new password" : "Reset your password"}
          </h1>
          <p className="text-sm text-rose-600 dark:text-pink-300">
            {hasRecoverySession
              ? "Choose a new password for your account."
              : "Enter your email and we'll send you a reset link."}
          </p>
        </div>
        {hasRecoverySession ? <UpdatePasswordForm /> : <RequestResetForm />}
      </div>
    </div>
  );
}
