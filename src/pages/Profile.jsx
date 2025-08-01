import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import doctorsData from "../data/doctor.json";
import AppointmentForm from "../components/AppointmentForm";

const Profile = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const doctor = doctorsData.find((doc) => doc.id.toString() === id);

  if (!doctor) return <p className="p-4">Doctor not found</p>;

  return (
    <div className="p-4 max-w-xl mx-auto">
      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="mb-4 text-blue-600 underline"
      >
        ← Back to Home
      </button>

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
      {doctor.available && <AppointmentForm doctor={doctor} />}
    </div>
  );
};

export default Profile;
