import { useState } from "react";

import Header from "./components/Header";
import Navigation from "./components/Navigation";
import TodoApp from "./components/TodoApp";
import NotesApp from "./components/NotesApp";

function App() {
  const [activePage, setActivePage] = useState("todo");

  return (
    <div className="app">
      {/* Header */}
      <Header />

      {/* Navigation */}
      <Navigation
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Main Content */}
      <main>
        {activePage === "todo" && <TodoApp />}

        {activePage === "notes" && <NotesApp />}
      </main>
    </div>
  );
}

export default App;