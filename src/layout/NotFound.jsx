import { Link } from "react-router";

const NotFound = () => {
  return (
    <div className="flex min-h-[60vh] items-center justify-center px-8 py-12">
      <div className="max-w-[420px] text-center">
        <h1 className="font-[var(--serif)] text-[96px] font-normal leading-none text-[var(--accent)]">
          404
        </h1>

        <h2 className="mt-4 text-2xl font-semibold">
          Page not found
        </h2>

        <p className="mt-2 text-sm text-[var(--text2)]">
          The page you're looking for
          doesn't exist or has been
          moved.
        </p>

        <div className="mt-6">
          <Link to="/" className="btn btn-primary">
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
