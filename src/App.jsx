// src/App.jsx
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

/* ========= 1) What is React Router ========= */
const IntroToRouter = () => (
  <section style={{ marginBottom: "24px" }}>
    <h2>1. Introduction to React Router</h2>
    <p>
      React Router is a library that lets single-page React apps show different
      components for different URLs without reloading the page. It is used to
      create multiple pages (routes), handle navigation, and control what UI is
      shown for each path.
    </p>
  </section>
);

/* ========= Simple pages used in routes ========= */
const Home = () => (
  <section>
    <h2>Home Page</h2>
    <p>Welcome to the main Home page.</p>
  </section>
);

const About = () => (
  <section>
    <h2>About Page</h2>
    <p>This is the About page for the main router demo.</p>
    {/* Nested outlet */}
    <Outlet />
  </section>
);

const AboutTeam = () => (
  <section>
    <h3>About - Team</h3>
    <p>Here you can read about the team.</p>
  </section>
);

const AboutCompany = () => (
  <section>
    <h3>About - Company</h3>
    <p>Here you can read about the company.</p>
  </section>
);

const NotFound = () => (
  <section>
    <h2>404 - Page Not Found</h2>
    <p>The page you are looking for does not exist.</p>
  </section>
);

const ProtectedPage = ({ isLoggedIn }) => (
  <section>
    <h2>Protected Page</h2>
    {isLoggedIn ? (
      <p>You can see this protected content.</p>
    ) : (
      <p>Access Denied. You are not logged in.</p>
    )}
  </section>
);

/* ========= 11) useNavigate example ========= */
const NavigateExample = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate("/"); // navigate programmatically
  };

  return (
    <section>
      <h2>useNavigate Example</h2>
      <p>Click the button to go to the Home page using useNavigate.</p>
      <button onClick={handleGoHome}>Go to Home</button>
    </section>
  );
};

/* ========= 12) Reusable Navbar with NavLink ========= */
const Navbar = () => {
  const linkStyle = ({ isActive }) => ({
    marginRight: "12px",
    textDecoration: "none",
    padding: "4px 8px",
    borderRadius: "4px",
    color: isActive ? "white" : "#333",
    backgroundColor: isActive ? "#007bff" : "transparent",
    border: "1px solid #007bff",
  });

  return (
    <nav style={{ marginBottom: "16px" }}>
      <NavLink to="/" style={linkStyle} end>
        Home
      </NavLink>
      <NavLink to="/about" style={linkStyle}>
        About
      </NavLink>
      <NavLink to="/contact" style={linkStyle}>
        Contact
      </NavLink>
      <NavLink to="/navigate-example" style={linkStyle}>
        Navigate Demo
      </NavLink>
      <NavLink to="/protected" style={linkStyle}>
        Protected
      </NavLink>
    </nav>
  );
};

/* ========= Mini Project 1: Simple Portfolio ========= */
const PortfolioHome = () => (
  <section>
    <h3>Portfolio - Home</h3>
    <p>Welcome to my portfolio homepage.</p>
  </section>
);

const PortfolioAbout = () => (
  <section>
    <h3>Portfolio - About</h3>
    <p>This section contains information about me.</p>
  </section>
);

const PortfolioContact = () => (
  <section>
    <h3>Portfolio - Contact</h3>
    <p>You can contact me via email@example.com.</p>
  </section>
);

const PortfolioNavbar = () => {
  const style = ({ isActive }) => ({
    marginRight: "8px",
    textDecoration: isActive ? "underline" : "none",
    color: isActive ? "green" : "black",
  });

  return (
    <nav style={{ marginBottom: "8px" }}>
      <NavLink to="/portfolio" style={style} end>
        Home
      </NavLink>
      <NavLink to="/portfolio/about" style={style}>
        About
      </NavLink>
      <NavLink to="/portfolio/contact" style={style}>
        Contact
      </NavLink>
    </nav>
  );
};

const PortfolioLayout = () => (
  <section style={{ border: "1px solid #ccc", padding: "8px" }}>
    <h2>Mini Project 1: Simple Portfolio</h2>
    <PortfolioNavbar />
    <Outlet />
  </section>
);

/* ========= Mini Project 2: Navigation App ========= */
const NavHome = () => (
  <section>
    <h3>Navigation App - Home</h3>
    <p>Home content for Navigation App.</p>
  </section>
);

const NavServices = () => (
  <section>
    <h3>Navigation App - Services</h3>
    <p>Details about available services.</p>
  </section>
);

const NavContact = () => (
  <section>
    <h3>Navigation App - Contact</h3>
    <p>Contact page of Navigation App.</p>
  </section>
);

const NavAppNavbar = () => {
  const style = ({ isActive }) => ({
    marginRight: "8px",
    fontWeight: isActive ? "bold" : "normal",
    color: isActive ? "purple" : "black",
  });

  return (
    <nav style={{ marginBottom: "8px" }}>
      <NavLink to="/nav-app" style={style} end>
        Home
      </NavLink>
      <NavLink to="/nav-app/services" style={style}>
        Services
      </NavLink>
      <NavLink to="/nav-app/contact" style={style}>
        Contact
      </NavLink>
    </nav>
  );
};

const NavAppLayout = () => (
  <section style={{ border: "1px solid #ccc", padding: "8px" }}>
    <h2>Mini Project 2: Navigation App</h2>
    <NavAppNavbar />
    <Outlet />
  </section>
);

/* ========= Mini Project 3: Static Blog ========= */
const BlogHome = () => (
  <section>
    <h3>Static Blog - Home</h3>
    <p>Welcome to the blog homepage.</p>
  </section>
);

const BlogPosts = () => (
  <section>
    <h3>Static Blog - Posts</h3>
    <p>List of sample posts here.</p>
  </section>
);

const BlogAbout = () => (
  <section>
    <h3>Static Blog - About</h3>
    <p>About this static blog.</p>
  </section>
);

const BlogNavbar = () => {
  const style = ({ isActive }) => ({
    marginRight: "8px",
    color: isActive ? "darkred" : "black",
  });

  return (
    <nav style={{ marginBottom: "8px" }}>
      <NavLink to="/blog" style={style} end>
        Home
      </NavLink>
      <NavLink to="/blog/posts" style={style}>
        Posts
      </NavLink>
      <NavLink to="/blog/about" style={style}>
        About
      </NavLink>
    </nav>
  );
};

const BlogLayout = () => (
  <section style={{ border: "1px solid #ccc", padding: "8px" }}>
    <h2>Mini Project 3: Static Blog</h2>
    <BlogNavbar />
    <Outlet />
  </section>
);

/* ========= Mini Project 4: Product Showcase ========= */
const ProductHome = () => (
  <section>
    <h3>Product Showcase - Home</h3>
    <p>Welcome to the product showcase homepage.</p>
  </section>
);

const ProductList = () => (
  <section>
    <h3>Product Showcase - Products</h3>
    <ul>
      <li>Product A</li>
      <li>Product B</li>
      <li>Product C</li>
    </ul>
  </section>
);

const ProductContact = () => (
  <section>
    <h3>Product Showcase - Contact</h3>
    <p>Contact us for more details about products.</p>
  </section>
);

const ProductNavbar = () => {
  const style = ({ isActive }) => ({
    marginRight: "8px",
    color: isActive ? "blue" : "black",
  });

  return (
    <nav style={{ marginBottom: "8px" }}>
      <NavLink to="/products" style={style} end>
        Home
      </NavLink>
      <NavLink to="/products/list" style={style}>
        Products
      </NavLink>
      <NavLink to="/products/contact" style={style}>
        Contact
      </NavLink>
    </nav>
  );
};

const ProductLayout = () => (
  <section style={{ border: "1px solid #ccc", padding: "8px" }}>
    <h2>Mini Project 4: Product Showcase</h2>
    <ProductNavbar />
    <Outlet />
  </section>
);

/* ========= Root component with BrowserRouter ========= */
const App = () => {
  const isLoggedIn = false; // static check for ProtectedPage

  return (
    <BrowserRouter>
      <div style={{ padding: "16px", fontFamily: "sans-serif" }}>
        <h1>Day 16 - React Router Tasks & Mini Projects</h1>

        {/* Task 1 explanation */}
        <IntroToRouter />

        {/* 12) Main Navbar with NavLink (also shows active styling) */}
        <Navbar />

        {/* Routing area */}
        <Routes>
          {/* 4) Basic routes, 6) exact usage → in v6 use 'end' on NavLink, '/' route already exact */}
          <Route path="/" element={<Home />} />

          {/* 10) Nested routes under About */}
          <Route path="/about" element={<About />}>
            <Route path="team" element={<AboutTeam />} />
            <Route path="company" element={<AboutCompany />} />
          </Route>

          {/* Simple Contact page used also by tasks */}
          <Route
            path="/contact"
            element={
              <section>
                <h2>Contact Page</h2>
                <p>This is a simple Contact page.</p>
              </section>
            }
          />

          {/* 11) useNavigate example */}
          <Route path="/navigate-example" element={<NavigateExample />} />

          {/* 13) Protected Page static check */}
          <Route
            path="/protected"
            element={<ProtectedPage isLoggedIn={isLoggedIn} />}
          />

          {/* 7) Default route redirect to Home */}
          <Route path="/home" element={<Navigate to="/" replace />} />

          {/* ===== Mini Project 1: Portfolio ===== */}
          <Route path="/portfolio" element={<PortfolioLayout />}>
            <Route index element={<PortfolioHome />} />
            <Route path="about" element={<PortfolioAbout />} />
            <Route path="contact" element={<PortfolioContact />} />
          </Route>

          {/* ===== Mini Project 2: Navigation App ===== */}
          <Route path="/nav-app" element={<NavAppLayout />}>
            <Route index element={<NavHome />} />
            <Route path="services" element={<NavServices />} />
            <Route path="contact" element={<NavContact />} />
          </Route>

          {/* ===== Mini Project 3: Static Blog ===== */}
          <Route path="/blog" element={<BlogLayout />}>
            <Route index element={<BlogHome />} />
            <Route path="posts" element={<BlogPosts />} />
            <Route path="about" element={<BlogAbout />} />
          </Route>

          {/* ===== Mini Project 4: Product Showcase ===== */}
          <Route path="/products" element={<ProductLayout />}>
            <Route index element={<ProductHome />} />
            <Route path="list" element={<ProductList />} />
            <Route path="contact" element={<ProductContact />} />
          </Route>

          {/* 8) 404 Page */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* Small help text for nested routes in About */}
        <section style={{ marginTop: "16px" }}>
          <h3>About Nested Links</h3>
          <p>
            Example nested links for About page:
            <br />
            <Link to="/about/team">About &gt; Team</Link> |{" "}
            <Link to="/about/company">About &gt; Company</Link>
          </p>
        </section>
      </div>
    </BrowserRouter>
  );
};

export default App;
