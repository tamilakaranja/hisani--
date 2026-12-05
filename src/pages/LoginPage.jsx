function LoginPage() {
  return (
    <main>
        <LoginPage/>
      <section>
        <a href="/">Hisani</a>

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