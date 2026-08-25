function Navigation({ activePage, setActivePage }) {
  return (
    <nav className="navigation">
      <button
        className={activePage === "todo" ? "active" : ""}
        onClick={() => setActivePage("todo")}
      >
        ✓ To-Do
      </button>

      <button
        className={activePage === "notes" ? "active" : ""}
        onClick={() => setActivePage("notes")}
      >
        ◇ Notes
      </button>
    </nav>
  );
}

export default Navigation;