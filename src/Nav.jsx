function Nav({ activeTab, setActiveTab }) {
  const handleClick = (e, tab) => {
    e.preventDefault();
    setActiveTab(tab);
  };

  return (
    <nav className="nav-bar">
      <a
        href="#all"
        className={activeTab === "all" ? "active" : ""}
        onClick={(e) => handleClick(e, "all")}
      >
        All Widget
      </a>
      <a
        href="#clock"
        className={activeTab === "clock" ? "active" : ""}
        onClick={(e) => handleClick(e, "clock")}
      >
        Clock
      </a>
      <a
        href="#tasks"
        className={activeTab === "tasks" ? "active" : ""}
        onClick={(e) => handleClick(e, "tasks")}
      >
        Task Manager
      </a>
      <a
        href="#notes"
        className={activeTab === "notes" ? "active" : ""}
        onClick={(e) => handleClick(e, "notes")}
      >
        Quick Notes
      </a>
    </nav>
  );
}

export default Nav;
