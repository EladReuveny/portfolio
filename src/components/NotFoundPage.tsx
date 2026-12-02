import { Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-(--bg-color) text-(--text-color) flex flex-col items-center justify-center px-6 selection:bg-(--primary-color) selection:text-(--text-color)">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[350px] w-[350px] sm:h-[500px] sm:w-[500px] rounded-full bg-(--primary-color) opacity-15 blur-[130px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)]"
      />

      <div className="relative z-10 max-w-xl text-center">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-(--primary-color)/30 bg-(--primary-color)/10 px-4 py-1.5 text-xs font-medium tracking-wider uppercase text-(--primary-color)">
          <span className="h-2 w-2 rounded-full bg-(--primary-color) animate-pulse" />
          Error 404
        </div>

        <h1 className="text-8xl sm:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-linear-to-b from-(--text-color) to-(--text-color)/30 select-none">
          404
        </h1>

        <h2 className="mt-4 text-2xl sm:text-4xl font-bold tracking-tight text-(--text-color)">
          Not found
        </h2>
        <p className="mt-4 text-base sm:text-lg text-(--text-color)/60 leading-relaxed">
          The page you’re looking for doesn’t exist, was moved, or is temporarily unavailable.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-(--primary-color) px-6 py-3.5 text-sm font-semibold text-(--text-color) shadow-lg shadow-(--primary-color)/25 hover:brightness-85 hover:-translate-y-0.5 active:translate-y-0"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>

          <button
            type="button"
            onClick={() => router.history.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-(--text-color)/15 bg-(--text-color)/5 px-6 py-3.5 text-sm font-semibold text-(--text-color) backdrop-blur-sm hover:border-(--primary-color)/50 hover:bg-(--primary-color)/15 hover:-translate-y-0.5 active:translate-y-0"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
        </div>
      </div>
    </main>
  );
}
