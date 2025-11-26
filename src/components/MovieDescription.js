import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const MovieDescription = ({ movies }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Validate YouTube embed URL for security
  const isValidYouTubeUrl = (url) => {
    if (!url) return false;
    try {
      const urlObj = new URL(url);
      return urlObj.hostname === 'www.youtube.com' && urlObj.pathname.startsWith('/embed/');
    } catch {
      return false;
    }
  };
  
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="container" style={{ paddingTop: "80px" }}>
        <div className="card border-0 shadow">
          <div className="card-body text-center py-5">
            <i className="bi bi-exclamation-triangle display-1 text-warning mb-3"></i>
            <h2 className="text-light mb-3">Movie Not Found</h2>
            <p className="text-muted mb-4">The movie you're looking for doesn't exist.</p>
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/')}
            >
              <i className="bi bi-arrow-left me-2"></i>
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const getTypeBadge = (type) => {
    const badges = {
      movie: "primary",
      series: "success",
      anime: "danger",
    };
    return badges[type] || "secondary";
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <i
        key={index}
        className={`bi bi-star${
          index < Math.floor(rating / 2) ? "-fill" : ""
        } rating-stars me-1`}
        style={{ fontSize: "1.2rem" }}
      ></i>
    ));
  };

  return (
    <div className="container" style={{ paddingTop: "80px", paddingBottom: "40px" }}>
      <div className="mb-4">
        <button 
          className="btn btn-outline-light"
          onClick={() => navigate('/')}
        >
          <i className="bi bi-arrow-left me-2"></i>
          Back to Home
        </button>
      </div>

      <div className="card border-0 shadow-lg">
        <div className="row g-0">
          <div className="col-md-4">
            <img
              src={movie.posterURL}
              className="img-fluid rounded-start"
              alt={movie.title}
              style={{
                height: "100%",
                objectFit: "cover",
                minHeight: "500px"
              }}
            />
          </div>
          <div className="col-md-8">
            <div className="card-body p-4">
              <div className="d-flex justify-content-between align-items-start mb-3">
                <h1 className="card-title text-light mb-0">{movie.title}</h1>
                <span
                  className={`badge bg-${getTypeBadge(movie.type)} type-badge`}
                >
                  <i
                    className={`bi bi-${
                      movie.type === "movie"
                        ? "film"
                        : movie.type === "series"
                        ? "tv"
                        : "controller"
                    } me-1`}
                  ></i>
                  {movie.type.toUpperCase()}
                </span>
              </div>

              <div className="mb-3">
                <div className="text-warning d-flex align-items-center">
                  {renderStars(movie.rating)}
                  <span className="text-light ms-2 fs-5">({movie.rating}/10)</span>
                </div>
              </div>

              <div className="mb-3">
                {movie.genre &&
                  movie.genre.split(", ").map((genre, index) => (
                    <span key={index} className="genre-tag">
                      {genre.trim()}
                    </span>
                  ))}
              </div>

              <div className="mb-4">
                <h5 className="text-light mb-3">
                  <i className="bi bi-info-circle me-2"></i>
                  Description
                </h5>
                <p className="card-text text-light fs-6 lh-lg">{movie.description}</p>
              </div>

              {movie.trailerLink && isValidYouTubeUrl(movie.trailerLink) && (
                <div className="mb-3">
                  <h5 className="text-light mb-3">
                    <i className="bi bi-play-circle me-2"></i>
                    Trailer
                  </h5>
                  <div className="ratio ratio-16x9">
                    <iframe
                      src={movie.trailerLink}
                      title={`${movie.title} Trailer`}
                      allowFullScreen
                      style={{ borderRadius: "8px" }}
                    ></iframe>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDescription;
