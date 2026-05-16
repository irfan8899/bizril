import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Booking() {
  const [services, setServices] = useState([]);
  const [units, setUnits] = useState([]);
  const [slots, setSlots] = useState([]);
  const [rentType, setRentType] = useState(null);

  const [blockedDates, setBlockedDates] = useState([]);

  const [form, setForm] = useState({
    serviceId: "",
    unitId: "",
    bookingDate: "",
    timeSlotId: "",
    namaPemesan: "",
    phone: ""
  });

  // LOAD SERVICES
  useEffect(() => {
    api.get("/services/public")
      .then((res) => setServices(res.data));
  }, []);

  // LOAD UNITS BY SERVICE
  useEffect(() => {
    if (!form.serviceId) return;

    const service = services.find(
      (s) => s.id === Number(form.serviceId)
    );

    setRentType(service?.rentType);

    api.get("/units/public", {
      params: { serviceId: form.serviceId }
    }).then((res) => setUnits(res.data));
  }, [form.serviceId, services]);

  // LOAD BOOKED DATES (DAILY)
  useEffect(() => {
    if (rentType !== "DAILY" || !form.unitId) {
      setBlockedDates([]);
      return;
    }

    api.get("/bookings/booked-dates", {
      params: { unitId: form.unitId }
    })
      .then((res) => setBlockedDates(res.data));
  }, [rentType, form.unitId]);

  // LOAD AVAILABLE SLOTS (HOURLY)
  useEffect(() => {
    if (rentType !== "HOURLY") return;
    if (!form.unitId || !form.bookingDate) return;

    api.get("/timeslots/available", {
      params: {
        unitId: form.unitId,
        bookingDate: form.bookingDate
      }
    }).then((res) => setSlots(res.data));
  }, [rentType, form.unitId, form.bookingDate]);

  // HANDLE CHANGE
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    // BLOCK DAILY
    if (
      rentType === "DAILY" &&
      blockedDates.includes(form.bookingDate)
    ) {
      alert("Tanggal ini sudah dibooking!");
      return;
    }

    const res = await api.post("/bookings", form);
    alert("Booking berhasil!");
    window.location.href = `/user/payment/${res.data.data.id}`;
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* SERVICE */}
      <select
        name="serviceId"
        value={form.serviceId}
        onChange={handleChange}
      >
        <option value="">Pilih layanan</option>
        {services.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      {/* UNIT */}
      <select
        name="unitId"
        value={form.unitId}
        onChange={handleChange}
      >
        <option value="">Pilih unit</option>
        {units.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
      </select>

      {/* DAILY */}
      {rentType === "DAILY" && (
        <>
          <input
            type="date"
            name="bookingDate"
            onChange={handleChange}
          />

          {blockedDates.includes(form.bookingDate) && (
            <p style={{ color: "red" }}>
              ⚠️ Tanggal sudah dibooking
            </p>
          )}
        </>
      )}

      {/* HOURLY */}
      {rentType === "HOURLY" && (
        <>
          <input
            type="date"
            name="bookingDate"
            onChange={handleChange}
          />

          <select
            name="timeSlotId"
            onChange={handleChange}
          >
            <option value="">Pilih slot jam</option>
            {slots.map((s) => (
              <option key={s.id} value={s.id}>
                {s.startTime} - {s.endTime}
              </option>
            ))}
          </select>
        </>
      )}

      <button type="submit">Booking</button>
    </form>
  );
}
