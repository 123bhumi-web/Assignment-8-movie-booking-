import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function BookingForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  const navigate = useNavigate();

  const location = useLocation();

  const movie = location.state?.movie;

  const handleSubmit = (e) => {
    e.preventDefault();

    navigate("/success", {
      state: {
        name,
        email,
        mobile,
        movie,
      },
    });
  };

  return (
    <div className="form-container">
      <h1>Book Your Seat</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="text"
          placeholder="Enter Mobile"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          required
        />

        <button type="submit">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}

export default BookingForm;