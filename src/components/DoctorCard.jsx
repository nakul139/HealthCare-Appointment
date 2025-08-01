import React from "react";
import { Link } from "react-router-dom";

const DoctorCard = ({ doctor }) => {
  return (
    <div className="bg-white p-4 shadow rounded-lg">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-full h-40 object-cover rounded"
      />
      <h2 className="text-xl font-semibold mt-2">{doctor.name}</h2>
      <p className="text-gray-600">{doctor.specialization}</p>
      <p
        className={`mt-1 ${
          doctor.available ? "text-green-600" : "text-red-600"
        }`}
      >
        {doctor.available ? "Available" : "Unavailable"}
      </p>
      <Link
        to={`/doctor/${doctor.id}`}
        className="mt-3 inline-block bg-blue-600 text-white rounded px-4 py-2 hover:bg-blue-700 transition"
      >
        View Profile
      </Link>
    </div>
  );
};

export default DoctorCard;
