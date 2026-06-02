import { useLocation } from "react-router-dom";

function Success() {
  const location = useLocation();

  const bookingId = Math.floor(Math.random() * 100000);

  const {
    name,
    email,
    mobile,
    movie,
  } = location.state || {};

  return (
    <div className="success-container">
      <div className="success-card">

        <div className="success-content">
          <h1>🎉 Seat Booked Successfully</h1>

          <h2>Booking ID: #{bookingId}</h2>

          <h3>{movie?.name}</h3>

          <p><strong>Name:</strong> {name}</p>

          <p><strong>Email:</strong> {email}</p>

          <p><strong>Mobile:</strong> {mobile}</p>

          <button>
            Enjoy Your Movie 🍿
          </button>
        </div>

      </div>
    </div>
  );
}

export default Success;