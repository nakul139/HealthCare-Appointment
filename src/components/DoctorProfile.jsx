import React from "react";

const DoctorProfile = ({ doctor }) => {
  return (
    <div className="p-4 max-w-xl mx-auto">
      <img
        src={doctor.image}
        alt={doctor.name}
        className="w-full h-60 object-cover rounded"
      />
      <h2 className="text-2xl font-semibold mt-2">{doctor.name}</h2>
      <p className="text-gray-600">{doctor.specialization}</p>
      <p className="mt-1">{doctor.bio}</p>
      <p
        className={`mt-2 ${
          doctor.available ? "text-green-600" : "text-red-600"
        }`}
      >
        {doctor.available
          ? "Available for Appointments"
          : "Currently Unavailable"}
      </p>
    </div>
  );
};

export default DoctorProfile;
