import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import logo from "../assets/logo.png";
import { ADMIN_EMAIL } from "../utils/admin";



function LoginPage() {
    const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const email = formData.get("email");
  const password = formData.get("password");

  setLoading(true);
  setMessage("");

  try {
    const { user } = await signInWithEmailAndPassword(auth, email, password);

    setIsError(false);
    setMessage("Login successful! Redirecting...");
    setTimeout(() => navigate(user.email === ADMIN_EMAIL ? "/admin" : "/home"), 1000);
  } catch (error) {
    setIsError(true);
    if (
      error.code === "auth/invalid-credential" ||
      error.code === "auth/user-not-found" ||
      error.code === "auth/wrong-password"
    ) {
      setMessage("Wrong email or password");
    } else if (error.code === "auth/invalid-email") {
      setMessage("Please enter a valid email");
    } else if (error.code === "auth/too-many-requests") {
      setMessage("Too many attempts. Try again later");
    } else {
      setMessage("Something went wrong. Please try again.");
    }
  }

  setLoading(false);
}
  return (
    <main className="min-h-screen bg-[#0f3728] flex items-center justify-center px-4">
      <section className="w-full max-w-md bg-white rounded-2xl p-8 shadow-lg">
        <a href="/" className="flex items-center gap-3">
          <img src={logo} alt="Hisani logo" className="h-10 w-auto" />
          <span className="text-2xl font-bold text-[#0b1325]">Hisani</span>
        </a>

        <h1 className="mt-6 text-3xl font-bold text-[#0b1325]">Welcome back</h1>
        <p className="mt-2 text-[#0b1325]/70">
          Log in to keep giving and following your causes.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm text-[#0b1325] mb-1">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="you@example.com"
              className="w-full rounded-lg bg-white border border-[#0b1325]/20 px-4 py-3 text-[#0b1325] placeholder-gray-400 focus:outline-none focus:border-[#f2b53a]"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm text-[#0b1325] mb-1">
              Password
            </label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Your password"
              className="w-full rounded-lg bg-white border border-[#0b1325]/20 px-4 py-3 text-[#0b1325] placeholder-gray-400 focus:outline-none focus:border-[#f2b53a]"
            />
          </div>

          <a
            href="/forgot-password"
            className="block text-right text-sm text-[#0b1325]/70 hover:text-[#f2b53a]"
          >
            Forgot password?
          </a>

          {message && (
            <p className={`text-sm ${isError ? "text-red-600" : "text-green-700"}`}>
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[#f2b53a] py-3 font-semibold text-[#0b1325] hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Log in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#0b1325]/70">
          New to Hisani?{" "}
          <a href="/signup" className="text-[#0b1325] font-semibold underline hover:text-[#f2b53a]">
            Create an account
          </a>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;