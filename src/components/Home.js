import React from "react";
import MovieList from "./MovieList";
import Filter from "./Filter";
import AddMovie from "./AddMovie";

const Home = ({
  movies,
  filteredMovies,
  titleFilter,
  rateFilter,
  typeFilter,
  onTitleFilterChange,
  onRateFilterChange,
  onTypeFilterChange,
  onAddMovie,
}) => {
  return (
    <>
      <div className="row mb-5">
        <div className="col-12">
          <div className="hero-section text-center p-5 rounded-4 shadow">
            <h1 className="display-4 fw-bold text-white mb-3">
              <i className="bi bi-film me-3"></i>
              Discover Cinematic Magic
            </h1>
            <p className="lead text-light mb-4">
              Explore our curated collection of movies, series, and anime from
              around the world
            </p>
            <div className="row justify-content-center">
              <div className="col-auto">
                <span className="badge bg-primary me-2 p-2">
                  <i className="bi bi-film me-1"></i>Movies
                </span>
                <span className="badge bg-success me-2 p-2">
                  <i className="bi bi-tv me-1"></i>TV Series
                </span>
                <span className="badge bg-danger p-2">
                  <i className="bi bi-controller me-1"></i>Anime
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-12">
          <AddMovie onAddMovie={onAddMovie} />
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-12">
          <Filter
            titleFilter={titleFilter}
            rateFilter={rateFilter}
            typeFilter={typeFilter}
            onTitleFilterChange={onTitleFilterChange}
            onRateFilterChange={onRateFilterChange}
            onTypeFilterChange={onTypeFilterChange}
          />
        </div>
      </div>

      <div className="row mb-4">
        <div className="col-12">
          <div className="card stats-card shadow border-0">
            <div className="card-body py-3">
              <div className="row text-center">
                <div className="col-md-3 mb-3 mb-md-0">
                  <div className="stat-item">
                    <h3 className="text-primary mb-1">{movies.length}</h3>
                    <small className="text-muted">Total Titles</small>
                  </div>
                </div>
                <div className="col-md-3 mb-3 mb-md-0">
                  <div className="stat-item">
                    <h3 className="text-success mb-1">
                      {filteredMovies.length}
                    </h3>
                    <small className="text-muted">Showing Now</small>
                  </div>
                </div>
                <div className="col-md-3 mb-3 mb-md-0">
                  <div className="stat-item">
                    <h3 className="text-warning mb-1">
                      {movies.length > 0
                        ? (
                            movies.reduce(
                              (acc, movie) => acc + movie.rating,
                              0
                            ) / movies.length
                          ).toFixed(1)
                        : "0.0"}
                    </h3>
                    <small className="text-muted">Avg Rating</small>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="stat-item">
                    <h3 className="text-info mb-1">
                      {[...new Set(movies.map((movie) => movie.type))].length}
                    </h3>
                    <small className="text-muted">Categories</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <MovieList movies={filteredMovies} />
        </div>
      </div>
    </>
  );
};

export default Home;
