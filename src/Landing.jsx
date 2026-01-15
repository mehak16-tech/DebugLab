import { Link } from 'react-router-dom';
import './Landing.css';

const Landing = ({ theme, toggleTheme }) => {

  return (
    <div className="landing-container">
      <div className="top-nav">
        <div className="nav-buttons">
          <Link to="/login" className="btn btn-outline">
            Login
          </Link>
          <Link to="/signup" className="btn btn-secondary">
            Sign Up
          </Link>
        </div>
      </div>
      <div className="landing-content">
        <h1 className="landing-title">DebugLab</h1>
        <p className="landing-description">
          A debugging practice platform to sharpen your programming skills
        </p>
        <div className="center-button">
          <Link to="/editor" className="btn btn-primary">
            Start Debugging
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing;
