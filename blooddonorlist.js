import { useEffect, useState } from "react";
import axios from "axios";

const AddDonor = () => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [bloodgroup, setBloodgroup] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [location, setLocation] = useState("");
  const [lastDonated, setLastDonated] = useState("");
  const [available, setAvailable] = useState("Yes");

  const [donors, setDonors] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [filterBloodgroup, setFilterBloodgroup] = useState("");
  const [filterPlace, setFilterPlace] = useState("");

  const [currentPage, setCurrentPage] = useState(1);
  const donorsPerPage = 5;

 const fetchDonors = async () => {
  try {
    const res = await axios.get(`http://localhost:5000/api/donors/filters`, { 
      params: {
        bloodgroup: filterBloodgroup,
        place: filterPlace,
      },
    });
    setDonors(res.data);
  } catch (err) {
    console.error("Error fetching donors", err);
  }
};
  useEffect(() => {
    fetchDonors();
  }, [filterBloodgroup, filterPlace]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = {
      name, age: Number(age), gender, bloodgroup,
      phone, email, address, location, lastDonated, available,
    };

    try {
      if (editingId) {
        await axios.put(`http://localhost:5000/api/donors/${editingId}`, formData);
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/donors/post", formData);
      }
      resetForm();
      fetchDonors();
    } catch (err) {
      console.error("Submit failed", err);
    }
  };

  const resetForm = () => {
    setName(""); setAge(""); setGender(""); setBloodgroup("");
    setPhone(""); setEmail(""); setAddress(""); setLocation("");
    setLastDonated(""); setAvailable("Yes"); setEditingId(null);
  };

  const handleEdit = (donor) => {
    setEditingId(donor._id);
    setName(donor.name); setAge(donor.age); setGender(donor.gender);
    setBloodgroup(donor.bloodgroup); setPhone(donor.phone);
    setEmail(donor.email); setAddress(donor.address); setLocation(donor.location);
    setLastDonated(donor.lastDonated || ""); setAvailable(donor.available);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/donors/${id}`);
      fetchDonors();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  const indexOfLast = currentPage * donorsPerPage;
  const indexOfFirst = indexOfLast - donorsPerPage;
  const currentDonors = donors.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(donors.length / donorsPerPage);

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>{editingId ? "Edit Donor" : "Add Donor"}</h2>

      <form onSubmit={handleSubmit} method="POST" style={styles.form}>
        <label>Name</label>
        <input style={styles.input} type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />

        <label>Age</label>
        <input style={styles.input} type="number" placeholder="Age" value={age} onChange={(e) => setAge(e.target.value)} required />

        <label>Gender</label>
        <select style={styles.input} value={gender} onChange={(e) => setGender(e.target.value)} required>
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>

        <label>Blood Group</label>
        <input style={styles.input} type="text" placeholder="Blood Group" value={bloodgroup} onChange={(e) => setBloodgroup(e.target.value)} required />

        <label>Phone</label>
        <input style={styles.input} type="text" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} required />

        <label>Email</label>
        <input style={styles.input} type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />

        <label>Address</label>
        <input style={styles.input} type="text" placeholder="Address" value={address} onChange={(e) => setAddress(e.target.value)} required />

        <label>Location</label>
        <input style={styles.input} type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} required />

        <label>Last Donated</label>
        <input style={styles.input} type="date" value={lastDonated} onChange={(e) => setLastDonated(e.target.value)} />

        <label>Available</label>
        <select style={styles.input} value={available} onChange={(e) => setAvailable(e.target.value)} required>
          <option>Yes</option>
          <option>No</option>
        </select>

        <div style={styles.buttonGroup}>
          <button type="submit" style={styles.button}>{editingId ? "Update" : "Add"}</button>
          {editingId && (
            <button type="button" onClick={resetForm} style={{ ...styles.button, backgroundColor: "#aaa" }}>Cancel</button>
          )}
        </div>
      </form>

      <hr />

      {/* 🔎 Filter Section */}
      <h3 style={styles.heading}>Filter Donors</h3>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter Blood Group"
          value={filterBloodgroup}
          onChange={(e) => setFilterBloodgroup(e.target.value)}
          style={{ ...styles.input, flex: 1 }}
        />
        <input
          type="text"
          placeholder="Enter Place"
          value={filterPlace}
          onChange={(e) => setFilterPlace(e.target.value)}
          style={{ ...styles.input, flex: 1 }}
        />
        <button onClick={fetchDonors} style={styles.button}>Filter</button>
      </div>

      <h3 style={styles.heading}>Donor List</h3>
      {currentDonors.length === 0 ? (
        <p>No donors found.</p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {currentDonors.map((donor) => (
            <li key={donor._id} style={styles.card}>
              <div><strong>{donor.name}</strong> | {donor.age} | {donor.gender} | {donor.bloodgroup}</div>
              <div>📞 {donor.phone} | ✉️ {donor.email}</div>
              <div>🏠 {donor.address}, {donor.location}</div>
              <div>🩸 Last Donated: {donor.lastDonated || "N/A"} | Available: {donor.available}</div>
              <div style={{ marginTop: "5px" }}>
                <button onClick={() => handleEdit(donor)} style={{ ...styles.smallButton, backgroundColor: "#4CAF50" }}>Edit</button>
                <button onClick={() => handleDelete(donor._id)} style={{ ...styles.smallButton, backgroundColor: "#f44336" }}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <div style={styles.pagination}>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => setCurrentPage(pageNum)}
              style={{
                ...styles.pageButton,
                backgroundColor: pageNum === currentPage ? "#333" : "#eee",
                color: pageNum === currentPage ? "#fff" : "#000",
              }}
            >
              {pageNum}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: { padding: "20px", maxWidth: "900px", margin: "auto", fontFamily: "Arial" },
  heading: { marginBottom: "10px", color: "#333" },
  form: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "20px" },
  input: {
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "12px",
    backgroundColor: "#f0f8ff",
    boxShadow: "inset 0 1px 3px rgba(0,0,0,0.1)",
    transition: "0.3s",
    outline: "none",
    fontSize: "15px"
  },
  buttonGroup: { gridColumn: "span 2", display: "flex", gap: "10px", justifyContent: "flex-start" },
  button: {
    padding: "10px 20px",
    backgroundColor: "#007BFF",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold"
  },
  card: {
    border: "1px solid #ccc",
    padding: "12px",
    marginBottom: "8px",
    borderRadius: "10px",
    backgroundColor: "#f9f9f9"
  },
  smallButton: {
    marginRight: "10px",
    padding: "6px 12px",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px"
  },
  pagination: { display: "flex", gap: "5px", marginTop: "10px" },
  pageButton: {
    padding: "5px 10px",
    border: "none",
    cursor: "pointer",
    borderRadius: "4px"
  }
};

export default AddDonor;
