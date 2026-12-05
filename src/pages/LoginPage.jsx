import logo from "../assets/logo.png";


function LoginPage() {


  return (
    <main className="min-h-screen bg-black flex items-center justify-center px-4">
      
      <section className="w-full max-w-md bg-[#9fb5ab] rounded-2xl p-8 shadow-lg">
        <a href="/" className="flex items-center gap-3">

          <span className="text-2xl font-bold text-[#0b1325]">Hisani</span>
        </a>




        
        <h1 className="mt-6 text-3xl font-bold text-black">Welcome back</h1>
        <p className="mt-2 text-black">Log in to keep giving and following your causes.</p>

        <form className="mt-8 space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm text-black mb-1">Email</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" className="w-full rounded-lg bg-black/40 border border-[#a9cdbe]/30 px-4 py-3 text-black placeholder-gray-500 focus:outline-none focus:border-[#f2b53a]" />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm text-black mb-1">Password</label>
            <input type="password" id="password" name="password" placeholder="Your password" className="w-full rounded-lg bg-black/40 border border-[#a9cdbe]/30 px-4 py-3 text-black placeholder-gray-500 focus:outline-none focus:border-[#f2b53a]" />
          </div>

          <a href="/forgot-password" className="block text-right text-sm text-black hover:text-[#]">Forgot password?</a>

          <button type="submit" className="w-full rounded-lg bg-[#f2b53a] py-3 font-semibold text-[#0b1325] hover:opacity-90 transition">Log in</button>
        </form>

        <p className="mt-6 text-center text-sm text-black">
          New to Hisani? <a href="/signup" className="text-[#0b1325] font-semibold hover:underline">Create an account</a>
        </p>
      </section>
    </main>
  );
}

export default LoginPage;