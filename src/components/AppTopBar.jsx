function AppTopBar() {
  return (
    <header>
      <a href="/home">Hisani</a>

      <input
        type="search"
        aria-label="Search"
        placeholder="Search people, charities and causes"
      />

      <button type="button">Start a campaign</button>

      <button type="button" aria-label="Notifications">
        <span>Bell icon</span>
        <span>4</span>
      </button>

      <div>AW</div>
    </header>
  );
}

export default AppTopBar;