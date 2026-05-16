import { useState } from "react";
import api from "../../services/api";

export default function CheckStatus() {
  const [code, setCode] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  const handleCheck = async () => {
    try {
      const cleanCode = code.trim();
      const res = await api.get(`/bookings/check/${cleanCode}`);
      setData(res.data);
      setError("");
    } catch (err) {
      setData(null);
      setError("Booking tidak ditemukan");
    }
  };

  return (
    <div style={{ padding: 30 }}>
      <h2>Cek Status Booking</h2>

      <input
        type="text"
        placeholder="Masukkan kode booking"
        value={code}
        onChange={(e) => setCode(e.target.value)}
        style={{ padding: 10, width: 300 }}
      />

      <br /><br />

      <button onClick={handleCheck}>Cek Status</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {data && (
        <div style={{ marginTop: 20 }}>
          <h3>Detail Booking</h3>
          <p><b>Nama:</b> {data.namaPemesan}</p>
          <p><b>Status:</b> {data.status}</p>
          <p>
            <b>Tanggal:</b>{" "}
            {new Date(data.createdAt).toLocaleDateString()}
          </p>
          <p><b>Kode Booking:</b> {data.bookingCode}</p>
        </div>
      )}
    </div>
  );
}
