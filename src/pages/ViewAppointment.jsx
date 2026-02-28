import React, { useState, useEffect } from "react";

export default function ViewAppointment() {

  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    doctor: "",
    date: "",
    time: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // POST using fetch
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "https://rukia-o3z3.onrender.com/api/book-appointment/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include",
          body: JSON.stringify(formData)
        }
      );

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Failed to book appointment");
      }

      fetchAppointments();
      alert("Appointment booked successfully");

    } catch (error) {
      console.error(error);
      alert("Error booking appointment: " + error.message);
    }
  };

    const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `https://rukia-o3z3.onrender.com/api/cancel-appointment/${id}/`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to cancel-appointment");
      }

      fetchAppointments();
      alert("Appointment cancelled successfully");

    } catch (error) {
      console.error(error);
      alert("Error canceling appointment");
    }
  };

  // GET using fetch
  const fetchAppointments = async () => {
    try {
      const response = await fetch(
        "https://rukia-o3z3.onrender.com/api/appointments/",
        {
          credentials: "include"
        }
      );

      const data = await response.json();
      setAppointments(data);

    } catch (error) {
      console.error(error);
    }
  };

   // GET using fetch
  const fetchDoctors = async () => {
    try {
      const response = await fetch(
        "https://rukia-o3z3.onrender.com/api/doctors/",
        {
          credentials: "include"
        }
      );

      const data = await response.json();
      setDoctors(data);

    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h1>View Appointments List</h1>

        <button
          type="button"
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#exampleModal"
        >
          Add Appointment
        </button>
      </div>

      {/* Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th>Patient Name</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Time</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {appointments.length > 0 ? (
            appointments.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.patient_name}</td>
                <td>{item.doctor_name}</td>
                <td>{item.date}</td>
                <td>{item.time}</td>
                <td><button onClick={() => handleDelete(item.id)} className="btn btn-danger">cancel-appointment</button></td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No appointments found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Modal */}
      <div
        className="modal fade"
        id="exampleModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title">Book Appointment</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">

              <form onSubmit={handleSubmit}>

                <div className="mb-3">
                  <input
                    type="text"
                    name="name"
                    placeholder="Patient Name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="text"
                    name="phone"
                    placeholder="Phone"
                    className="form-control"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label>Doctor</label>
                  <select
                    name="doctor"
                    className="form-select"
                    value={formData.doctor}
                    onChange={handleChange}
                    required
                  >

                    <option value="">-- Select Doctor --</option>
                    {doctors.map((doctor) => (
                      <option key={doctor.id} value={doctor.id}>
                        {doctor.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <input
                    type="date"
                    name="date"
                    className="form-control"
                    value={formData.date}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="mb-3">
                  <input
                    type="time"
                    name="time"
                    className="form-control"
                    value={formData.time}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-success w-100">
                  Book Appointment
                </button>

              </form>

            </div>

          </div>
        </div>
      </div>
    </>
  );
}
