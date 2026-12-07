import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import logo from "../assets/logo.png";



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
    await signInWithEmailAndPassword(auth, email, password);

    setIsError(false);
    setMessage("Login successful! Redirecting...");
    setTimeout(() => navigate("/home"), 1000);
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