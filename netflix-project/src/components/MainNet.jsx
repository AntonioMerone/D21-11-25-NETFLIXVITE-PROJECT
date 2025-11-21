import React, { Component } from "react";
import { Container, Row, Col, Dropdown } from "react-bootstrap";

// API
const API_KEY = "35fb3c71";
const API_URL = "https://www.omdbapi.com/";

export default class ShowsSection extends Component {
  state = {
    sections: [],
    hasError: false,
  };

  // zona film
  filmList = [
    { title: "New Releases", query: "James Bond" },
    { title: "Trending Now", query: "Fast And Furious" },
    { title: "Watch it Again", query: "Rocky" },
  ];

  // funzione di fetch chiamata  pokemon
  componentDidMount() {
    this.pokemon();
  }

  pokemon() {
    this.setState({ hasError: false });
    // Filtro solo i film qui evitando i giochi
    this.filmList.forEach((section) => {
      fetch(
        `${API_URL}?apikey=${API_KEY}&s=${encodeURIComponent(section.query)}`
      )
        .then((res) => res.json())
        .then((data) => {
          const soloFilm = (data.Search || []).filter(
            (movie) => movie.Type === "movie"
          );

          this.setState((prev) => ({
            sections: [
              ...prev.sections,
              { title: section.title, movies: soloFilm },
            ],
          }));
        })
        .catch((err) => {
          console.error("Errore OMDb:", err);
          this.setState({ hasError: true });
        });
    });
  }

  render() {
    const { sections, hasError } = this.state;

    return (
      <Container fluid className="px-4 text-white bg-dark">
        <div className="d-flex justify-content-between align-items-center">
          <div className="d-flex align-items-center">
            <h2 className="mb-4">TV Shows</h2>

            <Dropdown className="ms-4 mt-1">
              <Dropdown.Toggle
                size="sm"
                variant="secondary"
                className="rounded-0"
                style={{ backgroundColor: "#221f1f" }}
              >
                Genres
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item href="#">Comedy</Dropdown.Item>
                <Dropdown.Item href="#">Drama</Dropdown.Item>
                <Dropdown.Item href="#">Thriller</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>

          <div className="d-flex gap-3">
            <i className="bi bi-grid icons"></i>
            <i className="bi bi-grid-3x3 icons"></i>
          </div>
        </div>

        {hasError && <p className="text-danger">Errores</p>}

        {sections.map((section, idx) => (
          <div key={idx}>
            <h4 className="mt-3 mb-2">{section.title}</h4>

            <Row className="row-cols-1 row-cols-sm-2 row-cols-lg-4 row-cols-xl-6 mb-4">
              {section.movies.map((movie) => (
                <Col key={movie.imdbID} className="mb-2 text-center px-1">
                  <img
                    className="img-fluid"
                    src={
                      movie.Poster && movie.Poster !== "N/A"
                        ? movie.Poster
                        : "/assets/placeholder.png"
                    }
                    alt={movie.Title}
                  />
                </Col>
              ))}
            </Row>
          </div>
        ))}
      </Container>
    );
  }
}
