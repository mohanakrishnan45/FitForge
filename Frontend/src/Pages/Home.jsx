
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <section className="hero">

        <div className="hero-content">
          <h1>
            BUILD YOUR <span>BEST SELF.</span>
          </h1>

          <p>
            Transform your body. Improve your health.
            Start your fitness journey with FitForge.
          </p>

          <div className="hero-buttons">
            <button onClick={() => navigate("/bmi")}>
              Explore Fitness
            </button>

            <button
              className="secondary-btn"
              onClick={() => navigate("/calories")}
            >
              Get FitForge AI
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img src="/Workout.png" alt="Athlete working out"  className="workout-image"/>
        </div>

      </section>
    </div>
  );
}

export default Home;
