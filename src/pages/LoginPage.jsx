import logo from "../assets/logo.png";


function LoginPage() {


  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-4">
      
      <section className="w-full max-w-md bg-[#9fb5ab] rounded-2xl p-8 shadow-lg">
        <a href="/" className="flex items-center gap-3">

          <span className="text-2xl font-bold text-[#0b1325]">Hisani</span>
        </a>




        
        <h1>Welcome back</h1>
        <p>Log in to keep giving and following your causes.</p>

        <form>
          <div>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Your password" />
          </div>

          <a href="/forgot-password">Forgot password?</a>

          <button type="submit">Log in</button>
        </form>

        <p>
          New to Hisani? <a href="/signup">Create an account</a>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;