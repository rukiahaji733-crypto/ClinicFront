import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {

  return (
    <>
<div className="sidenav">
  <Link to="/home">Home</Link>
  <Link to="/view-appointments">View Appointments</Link>
  <Link to="/doctors">Doctors</Link>
  <Link to="/register-patient">Register Patient</Link>
</div>
   </>

  )
}

export default Sidebar;
