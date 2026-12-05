function SignupPage() {
  return (
    <main>
      <section>
        <a href="/">Hisani</a>

        <h1>Create your account</h1>
        <p>Join Hisani and start giving to causes you care about.</p>

        <form>
          <div>
            <label htmlFor="name">Full name</label>
            <input type="text" id="name" name="name" placeholder="Your full name" />
          </div>

          <div>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" />
          </div>

          <div>
            <label htmlFor="password">Password</label>
            <input type="password" id="password" name="password" placeholder="Create a password" />
          </div>

          <div>
            <label htmlFor="confirmPassword">Confirm password</label>
            <input type="password" id="confirmPassword" name="confirmPassword" placeholder="Repeat your password" />
          </div>

          <button type="submit">Sign up</button>
        </form>

        <p>
          Already have an account? <a href="/login">Log in</a>
        </p>
      </section>
    </main>
  );
}

export default SignupPage;