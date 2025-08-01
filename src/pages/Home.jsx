import React, { useState, useEffect } from "react";
import doctorsData from "../data/doctor.json";
import DoctorCard from "../components/DoctorCard";

const Home = () => {
  const [search, setSearch] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState(doctorsData);

  useEffect(() => {
    setFilteredDoctors(
      doctorsData.filter(
        (doc) =>
          doc.name.toLowerCase().includes(search.toLowerCase()) ||
          doc.specialization.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search]);

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Doctors</h1>
      <input
        type="text"
        placeholder="Search by name or specialization"
        className="p-2 border w-full mb-4 rounded"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {filteredDoctors.map((doc) => (
          <DoctorCard key={doc.id} doctor={doc} />
        ))}
      </div>
    </div>
  );
};

export default Home;
