export default function Masthead({
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onFilterNav,
  onSubscribe,
  menuBtnRef,
  navRef
}) {
  const filterLink = (kind) => (event) => {
    event.preventDefault();
    onFilterNav(kind);
  };

  return (
    <header className="masthead">
      <div className="topline">
        <p>Issue 14 <span aria-hidden="true">·</span> Autumn 2026</p>
        <p className="topline-mid">Independent since 2019</p>
        <button className="link-btn" type="button" onClick={onSubscribe}>
          Subscribe — £18 a year
        </button>
      </div>

      <div className="brandrow">
        <a className="brand" href="#main">Field Notes</a>
        <p className="brand-note">
          Essays on landscape, memory<br />and the places between.
        </p>
        <button
          ref={menuBtnRef}
          className="menu-btn"
          id="menuBtn"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="siteNav"
          onClick={onToggleMenu}
        >
          <span className="bars" aria-hidden="true"></span>
          <span className="sr">{menuOpen ? "Close menu" : "Open menu"}</span>
        </button>
      </div>

      <nav
        ref={navRef}
        id="siteNav"
        aria-label="Sections"
        className={menuOpen ? "is-open" : ""}
      >
        <a href="#lead" onClick={onCloseMenu}>Essays</a>
        <a href="#issue" onClick={filterLink("walk")}>Walks</a>
        <a href="#issue" onClick={filterLink("interview")}>Interviews</a>
        <a href="#archive" onClick={onCloseMenu}>Archive</a>
        <a href="#about" onClick={onCloseMenu}>About</a>
      </nav>
    </header>
  );
}
