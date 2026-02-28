import React, { useState, useEffect } from "react";

export default function Doctors() {

  const [Doctors, setDoctors] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    specialization: "",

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
        "https://rukia-o3z3.onrender.com/api/create-doctor/",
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
        throw new Error(data.error || "Failed to add doctor");
      }

      fetchDoctors();
      alert("Doctor added successfully");

    } catch (error) {
      console.error(error);
      alert("Error adding doctor: " + error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `https://rukia-o3z3.onrender.com/api/delete-doctor/${id}/`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json"
          },
          credentials: "include"
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete doctor");
      }

      fetchDoctors();
      alert("Doctor deleted successfully");

    } catch (error) {
      console.error(error);
      alert("Error deleting doctor");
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
    fetchDoctors();
  }, []);

  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <h1>Doctors List</h1>

        <button
          type="button"
          className="btn btn-primary"
          data-bs-toggle="modal"
          data-bs-target="#exampleModal"
        >
          Add Doctors
        </button>
      </div>

      {/* Table */}
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>#</th>
            <th> Name</th>
            <th>Specialization</th>
            <th>Action</th>
           
          </tr>
        </thead>

        <tbody>
          {Doctors.length > 0 ? (
            Doctors.map((item, index) => (
              <tr key={item.id}>
                <td>{index + 1}</td>
                <td>{item.name}</td>
                <td>{item.specialization}</td>
                <td><button onClick={() => handleDelete(item.id)} className="btn btn-danger">Delete</button></td>
               
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No Doctors found.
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
              <h5 className="modal-title">Add Doctor</h5>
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
                    placeholder="Doctor Name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                                <div className="mb-3">
                  <input
                    type="text"
                    name="specialization"
                    placeholder="Specialization"
                    className="form-control"
                    value={formData.specialization}
                    onChange={handleChange}
                    required
                  />
                </div>



                <button type="submit" className="btn btn-success w-100">
                  Add Doctors
                </button>

              </form>

            </div>

          </div>
        </div>
      </div>
    </>
  );
}
