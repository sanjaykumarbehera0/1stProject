import "./App.css"
function App() {
  return (
    <div className="page">
      {/* Navbar */}
      <nav className="navbar">
        <div className="logo">
          <span>NIKE</span>
          <div className="swoosh">✓</div>
        </div>

        <div className="nav-links">
          <a href="#">MENU</a>
          <a href="#">LOCATION</a>
          <a href="#">ABOUT</a>
          <a href="#">CONTACT</a>
        </div>

        <button className="login-btn">Login</button>
      </nav>

      {/* Hero Section */}
      <main className="hero">
        <div className="hero-content">
          <h1>
            YOUR FEET
            <br />
            DESERVE
            <br />
            THE BEST
          </h1>

          <p>
            YOUR FEET DESERVE THE BEST AND WE'RE HERE TO
            <br />
            HELP YOU WITH OUR SHOES. YOUR FEET DESERVE
            <br />
            THE BEST AND WE'RE HERE TO HELP YOU WITH OUR
            <br />
            SHOES.
          </p>

          <div className="buttons">
            <button className="shop-btn">Shop Now</button>
            <button className="category-btn">Category</button>
          </div>

          <div className="available">
            <span>Also Available On</span>

            <div className="stores">
              <div className="flipkart">🛒</div>
              <div className="amazon">a</div>
            </div>
          </div>
        </div>

        {/* Shoe */}
        <div className="shoe-container">
          <div className="shoe-shadow"></div>
          <div className="shoe-container">
  <img src="https://staticg.sportskeeda.com/editor/2023/01/f232e-16728303612964-1920.jpg" alt="Nike shoe" className="shoe-image" />
</div>
        </div>
      </main>
    </div>
  );
}

export default App;
