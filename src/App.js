import React, { useState } from 'react';
import './App.css';

function App() {
  // Movie data with local images
  const movies = [
    {
      id: 1,
      title: "Stranger Things",
      year: 2016,
      rating: 8.7,
      genre: "Drama, Fantasy, Horror",
      description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments.",
      image: "/images/stranger-things.jpg"
    },
    {
      id: 2,
      title: "The Queen's Gambit",
      year: 2020,
      rating: 8.6,
      genre: "Drama",
      description: "Orphaned chess prodigy Beth Harmon struggles with addiction in her quest to become the world's greatest chess player.",
      image: "/images/queens-gambit.jpg"
    },
    {
      id: 3,
      title: "Dark",
      year: 2017,
      rating: 8.8,
      genre: "Crime, Drama, Mystery",
      description: "A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families.",
      image: "/images/dark.jpg"
    },
    {
      id: 4,
      title: "Money Heist",
      year: 2017,
      rating: 8.3,
      genre: "Action, Crime, Mystery",
      description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history.",
      image: "/images/money-heist.jpg"
    },
    {
      id: 5,
      title: "The Crown",
      year: 2016,
      rating: 8.7,
      genre: "Biography, Drama, History",
      description: "Follows the political rivalries and romance of Queen Elizabeth II's reign and the events that shaped the second half of the twentieth century.",
      image: "/images/the-crown.jpg"
    },
    {
      id: 6,
      title: "Ozark",
      year: 2017,
      rating: 8.5,
      genre: "Crime, Drama, Thriller",
      description: "A financial adviser drags his family from Chicago to the Missouri Ozarks, where he must launder money to appease a drug boss.",
      image: "/images/ozark.jpg"
    },
    {
      id: 7,
      title: "Narcos",
      year: 2015,
      rating: 8.8,
      genre: "Biography, Crime, Drama",
      description: "A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar.",
      image: "/images/narcos.jpg"
    },
    {
      id: 8,
      title: "The Witcher",
      year: 2019,
      rating: 8.2,
      genre: "Action, Adventure, Drama",
      description: "Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world where people often prove more wicked than beasts.",
      image: "/images/the-witcher.jpg"
    },
    {
      id: 9,
      title: "Breaking Bad",
      year: 2008,
      rating: 9.5,
      genre: "Crime, Drama, Thriller",
      description: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine to secure his family's future.",
      image: "/images/breaking-bad.jpg"
    },
    {
      id: 10,
      title: "Bridgerton",
      year: 2020,
      rating: 7.3,
      genre: "Drama, Romance",
      description: "Wealth, lust, and betrayal set against the backdrop of Regency-era England, seen through the eyes of the powerful Bridgerton family.",
      image: "/images/bridgerton.jpg"
    }
  ];

  // State for login and selected movie
  const [selectedMovie, setSelectedMovie] = useState(movies[0]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Login function
 
const handleLogin = (e) => {
  e.preventDefault();

  if (email && password) {
    setIsLoggedIn(true);
    document.querySelector('.login-form').style.display = 'none';
    alert('Login successful!');
  } else {
    alert('Please enter email and password');
  }
};
const handleLogout = () => {
  setIsLoggedIn(false);
  setEmail('');
  setPassword('');
};


  return (
    <div className="app">
      {/* Header with Login/Logout */}
      <header className="header">
        <div className="logo">NETFLIX</div>
        
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#tv-shows">TV Shows</a>
          <a href="#movies">Movies</a>
          <a href="#new">New & Popular</a>
          <a href="#mylist">My List</a>
        </nav>

        <div className="login-section">
          {isLoggedIn ? (
            <div className="user-info">
              <span className="username">Welcome, User!</span>
              <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
          ) : (
            <button 
              onClick={() => document.querySelector('.login-form').style.display = 'flex'}
              className="login-btn"
            >
              Sign In
            </button>
          )}
        </div>
      </header>

      {/* Login Form (Initially hidden) */}
      <div className="login-form">
        <div className="login-box">
          <h2>Sign In</h2>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit" className="signin-btn">Sign In</button>
            <button 
              type="button" 
              className="close-btn"
              onClick={() => document.querySelector('.login-form').style.display = 'none'}
            >
              Cancel
            </button>
          </form>
          <p className="help-text">
            Need help? <a href="#help">Click here</a>
          </p>
        </div>
      </div>

      {/* Hero Section - Only show when logged in */}
      {isLoggedIn ? (
        <>
          {/* Hero Section with Featured Movie */}
          <div 
            className="hero-section"
            style={{
              background: `linear-gradient(to top, #141414 0%, transparent 50%), 
                          linear-gradient(to right, #141414 0%, transparent 30%),
                          url(${selectedMovie.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center'
            }}
          >
            <div className="hero-content">
              <h1 className="hero-title">{selectedMovie.title}</h1>
              <div className="movie-meta">
                <span className="rating">⭐ {selectedMovie.rating}/10</span>
                <span className="year">{selectedMovie.year}</span>
                <span className="genre">{selectedMovie.genre}</span>
              </div>
              <p className="hero-description">{selectedMovie.description}</p>
              <div className="hero-buttons">
                <button className="play-button">▶ Play</button>
                <button className="info-button">ℹ More Info</button>
              </div>
            </div>
          </div>

          {/* Movies List Section */}
          <div className="movies-section">
            <h2 className="section-title">Popular on Netflix</h2>
            <div className="movies-grid">
              {movies.map((movie) => (
                <div 
                  key={movie.id} 
                  className={`movie-card ${selectedMovie.id === movie.id ? 'selected' : ''}`}
                  onClick={() => setSelectedMovie(movie)}
                >
                  <div className="movie-image-container">
                    <img 
                      src={movie.image} 
                      alt={movie.title}
                      className="movie-image"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "https://via.placeholder.com/300x450?text=No+Image";
                      }}
                    />
                    <div className="movie-overlay">
                      <button className="card-play-button">▶</button>
                    </div>
                  </div>
                  <div className="movie-info">
                    <h3 className="movie-title">{movie.title}</h3>
                    <div className="card-meta">
                      <span className="card-rating">⭐ {movie.rating}</span>
                      <span className="card-year">{movie.year}</span>
                    </div>
                    <p className="card-genre">{movie.genre}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        /* Welcome Screen when not logged in */
        <div className="welcome-screen">
          <div className="welcome-content">
            <h1>Unlimited movies, TV shows, and more.</h1>
            <p>Watch anywhere. Cancel anytime.</p>
            <p>Ready to watch? Enter your email to create or restart your membership.</p>
            <div className="email-signup">
              <input 
                type="email" 
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button onClick={() => document.querySelector('.login-form').style.display = 'flex'}>
                Get Started >
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>© 2023 Netflix Clone. For educational purposes only.</p>
          <p>All images belong to their respective owners.</p>
          <div className="footer-links">
            <a href="#faq">FAQ</a>
            <a href="#help">Help Center</a>
            <a href="#terms">Terms of Use</a>
            <a href="#privacy">Privacy</a>
            <a href="#contact">Contact Us</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;