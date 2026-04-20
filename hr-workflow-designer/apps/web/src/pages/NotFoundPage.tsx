import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <div className="rounded-lg bg-white p-8 text-center shadow-sm">
        <h1 className="text-xl font-bold text-slate-900">Page not found</h1>
        <Link to="/" className="mt-3 inline-block text-brand-700 hover:underline">
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
}