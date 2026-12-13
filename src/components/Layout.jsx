import { NavLink, Outlet } from "react-router";

function Layout() {
  return (
    <div className="app">
      <header className="header">
        <div className="brand">HealthGuard Rwanda</div>
        <nav className="nav">
          <NavLink to="/" end className={({ isActive }) => "nav-link" + (isActive ? " nav-link-active" : "")}>
            Home
          </NavLink>
          <NavLink to="/citizens" className={({ isActive }) => "nav-link" + (isActive ? " nav-link-active" : "")}>
            Citizens
          </NavLink>
          <NavLink to="/enrollment-officers" className={({ isActive }) => "nav-link" + (isActive ? " nav-link-active" : "")}>
            Enrollment officers
          </NavLink>
          <NavLink to="/household-categories" className={({ isActive }) => "nav-link" + (isActive ? " nav-link-active" : "")}>
            Household categories
          </NavLink>
          <NavLink to="/sectors" className={({ isActive }) => "nav-link" + (isActive ? " nav-link-active" : "")}>
            Sectors
          </NavLink>
          <NavLink to="/enrollments" className={({ isActive }) => "nav-link" + (isActive ? " nav-link-active" : "")}>
            Enrollments
          </NavLink>
        </nav>
      </header>
      <main className="main">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
