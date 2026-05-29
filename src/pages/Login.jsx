export default function Login() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">NeuralArena</div>

          <div className="auth-title">
            Welcome Back Admin
          </div>

          <div className="auth-sub">
            Sign in to your account
          </div>
        </div>

        <form
          onSubmit={(event) =>
            event.preventDefault()
          }
        >
          <div className="form-group">
            <label htmlFor="email">Email</label>

            <input
              id="email"
              type="email"
              autoComplete="username"
              placeholder="admin@neuralarena.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary w-full"
          >
            Sign In →
          </button>
        </form>
      </div>
    </div>
  );
}
