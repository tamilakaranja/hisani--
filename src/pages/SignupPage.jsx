import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";
import logo from "../assets/logo.png";


function SignupPage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (password !== confirmPassword) {
      setIsError(true);
      setMessage("Passwords do not match");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);

      await updateProfile(result.user, { displayName: name });

      await setDoc(doc(db, "users", result.user.uid), {
        name,
        email,
        createdAt: serverTimestamp(),
      });

      setIsError(false);
      setMessage("Account created! Redirecting...");
      setTimeout(() => navigate("/home"), 1000);
    } catch (error) {
      setIsError(true);
      if (error.code === "auth/email-already-in-use") {
        setMessage("This email is already registered");
      } else if (error.code === "auth/weak-password") {
        setMessage("Password must be at least 6 characters");
      } else if (error.code === "auth/invalid-email") {
        setMessage("Please enter a valid email");
      } else {
        setMessage("Something went wrong. Please try again.");
      }
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen bg-[#0f3728] flex items-center justify-center px-4 py-10">
      <section className="w-full max-w-md bg-white rounded-2xl p-8 shadow-lg">
        <a href="/" className="flex items-center gap-3">
          <img src={logo} alt="Hisani logo" className="h-10 w-auto" />
          <span className="text-2xl font-bold text-[#0b1325]">Hisani</span>
        </a>

        <h1 className="mt-6 text-3xl font-bold text-[#0b1325]">Create your account</h1>
        <p className="mt-2 text-[#0b1325]/70">
          Join Hisani and start giving to causes you care about.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label htmlFor="name" className="block text-sm text-[#0b1325] mb-1">
              Full name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your full name"
              className="w-full rounded-lg bg-white border border-[#0b1325]/20 px-4 py-3 text-[#0b1325] placeholder-gray-400 focus:outline-none focus:border-[#f2b53a]"
            />
          </div>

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
              placeholder="Create a password"
              className="w-full rounded-lg bg-white border border-[#0b1325]/20 px-4 py-3 text-[#0b1325] placeholder-gray-400 focus:outline-none focus:border-[#f2b53a]"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm text-[#0b1325] mb-1">
              Confirm password
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="Repeat your password"
              className="w-full rounded-lg bg-white border border-[#0b1325]/20 px-4 py-3 text-[#0b1325] placeholder-gray-400 focus:outline-none focus:border-[#f2b53a]"
            />
          </div>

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
            {loading ? "Creating account..." : "Sign up"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-[#0b1325]/70">
          Already have an account?{" "}
          <a href="/login" className="text-[#0b1325] font-semibold underline hover:text-[#f2b53a]">
            Log in
          </a>
        </p>
      </section>
    </main>
  );
}

export default SignupPage;

