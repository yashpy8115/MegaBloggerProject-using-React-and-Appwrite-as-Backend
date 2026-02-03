import React from "react";
import { Container, Logo, LogoutBtn } from "../index";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

/**
 * Header Component
 * Displays the navigation bar with logo and navigation links.
 * Dynamically renders links based on the user's authentication status.
 */
function Header() {
  // Retrieve auth status from Redux store with safe fallback
  const authStatus = useSelector((state) => state.auth?.status ?? false);
  const navigate = useNavigate();

  // Navigation items configuration
  const navItems = [
    {
      name: "Home",
      slug: "/",
      active: true,
    },
    {
      name: "Login",
      slug: "/login",
      active: !authStatus, // Show only when NOT logged in
    },
    {
      name: "Signup",
      slug: "/signup",
      active: !authStatus, // Show only when NOT logged in
    },
    {
      name: "All Posts",
      slug: "/all-posts",
      active: authStatus, // Show only when logged in
    },
    {
      name: "Add Post",
      slug: "/add-post",
      active: authStatus, // Show only when logged in
    },
  ];

  return (
    <header className="py-3 shadow bg-gray-500">
      <Container>
        <nav className="flex">
          {/* Logo Section */}
          <div className="mr-4">
            <Link to="/">
              <Logo width="70px" />
            </Link>
          </div>
          
          {/* Navigation Links */}
          <ul className="flex ml-auto">
            {navItems.map((item) =>
              item.active ? (
                <li key={item.name}>
                  <button
                    onClick={() => navigate(item.slug)}
                    className="inline-bock px-6 py-2 duration-200 hover:bg-blue-100 rounded-full"
                  >
                    {item.name}
                  </button>
                </li>
              ) : null,
            )}
            
            {/* Show Logout Button if authenticated */}
            {authStatus && (
              <li>
                <LogoutBtn />
              </li>
            )}
          </ul>
        </nav>
      </Container>
    </header>
  );
}

export default Header;
