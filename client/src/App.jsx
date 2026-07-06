import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>🌿 AirPulse</h2>

        <div className="nav-links">
          <a href="#">Home</a>
          <a href="#">AQI Map</a>
          <a href="#">Report AQI</a>
          <a href="#">Login</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-content">
          <h1>Crowdsourced Air Quality Monitoring</h1>

          <p>
            AirPulse enables citizens to report localized Air Quality Index
            (AQI) values, helping create a real-time pollution map beyond
            traditional monitoring stations.
          </p>

          <div className="buttons">
            <button className="primary-btn">View AQI Map</button>
            <button className="secondary-btn">Report AQI</button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;