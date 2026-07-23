import background from "../assets/background.jpg";

function LandingPage({ onStart }) {
  return (
    <div
      className="landing-page"
      style={{
        backgroundImage: `linear-gradient(rgba(15,31,62,.75), rgba(15,31,62,.75)), url(${background})`,
      }}
    >
      <div className="overlay">
        <h1>Conference Expense Planner</h1>

        <p>
          Organize successful conferences with ease. Plan your venue,
          presentation equipment, and catering while keeping track of your
          expenses in one place.
        </p>

        <button onClick={onStart}>Get Started</button>
      </div>
    </div>
  );
}

export default LandingPage;
