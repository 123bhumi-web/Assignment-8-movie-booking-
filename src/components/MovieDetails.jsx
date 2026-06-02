import { useParams, useNavigate } from "react-router-dom";

function MovieDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  return (
    <div className="details">
      <h1>Movie Details</h1>

      <h2>Movie ID: {id}</h2>

      <p>
        This is an amazing movie. Click below to book your seats.
      </p>

      <button onClick={() => navigate("/book")}>
        Book Seat
      </button>
    </div>
  );
}

export default MovieDetails;