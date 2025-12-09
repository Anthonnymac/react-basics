function Herosection({ time, date, year }) {
  return (
    <section className="hero">
      <div className="hero-content">

        <h1 className="hero-title">Welcome to Our Website</h1>
        <p className="hero-subtitle">
          We're glad to have you here — enjoy your experience!
        </p>

        <div className="hero-box">
          <h3>Current Time: <span>{time}</span></h3>
          <h3>Date Today: <span>{date}</span></h3>
          <h3>Year: <span>{year}</span></h3>
        </div>

      </div>
    </section>
  );
}

export { Herosection };
