import React, { useState } from "react";
import axios from "axios";

const RequestBlood = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    requiredGroup: "",
    location: "",
  });

  const [donors, setDonors] = useState([]);
  const [message, setMessage] = useState("");
  const [searched, setSearched] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const submitRequest = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    setDonors([]);
    setSearched(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/requests/request",
        formData
      );

      const matchedDonors = res.data.matchedDonors;

      if (matchedDonors.length === 0) {
        // ✅ SEARCH DONE BUT NO MATCH
        setMessage("❌ No donors found for this blood group");
      } else {
        // ✅ MATCH FOUND
        setDonors(matchedDonors);
      }
    } catch (error) {
      console.error(error);
      setMessage("⚠️ Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ width: "420px", margin: "30px auto" }}>
      <h2>🩸 Blood Request</h2>

      <form onSubmit={submitRequest}>
        <input
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <br /><br />

        <input
          name="requiredGroup"
          placeholder="Blood Group (A+, B+...)"
          value={formData.requiredGroup}
          onChange={(e) =>
            setFormData({
              ...formData,
              requiredGroup: e.target.value.toUpperCase(),
            })
          }
          required
        />
        <br /><br />

        <input
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          required
        />
        <br /><br />

        <button type="submit" disabled={loading}>
          {loading ? "Searching..." : "Submit Request"}
        </button>
      </form>

      <br />

      {/* ✅ MESSAGE – ONLY AFTER SEARCH */}
      {searched && message && (
        <p style={{ color: "red", fontWeight: "bold" }}>{message}</p>
      )}

      {/* ✅ DONOR LIST */}
      {donors.map((d) => (
        <div
          key={d._id}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            marginTop: "10px",
            borderRadius: "6px",
          }}
        >
          <p><b>Name:</b> {d.name}</p>
          <p><b>Blood Group:</b> {d.bloodgroup}</p>
          <p><b>Phone:</b> {d.phone}</p>
          <p><b>Place:</b> {d.place}</p>
        </div>
      ))}
    </div>
  );
};

export default RequestBlood;