import React, { useState } from "react";

const PatentForm = () => {
  const [formData, setFormData] = useState({
    option: "",
    title: "",
    applicantName: "",
    applicantAddress: "",
    addressForService: "",
    email: "",
    contactNumber: "",
    date: "",
    technicalField: "",
    background: "",
    objective: "",
    summary: "",
    briefDescription: "",
    detailedDescription: "",
    claims: "",
    abstract: "",
  });

  const [inventors, setInventors] = useState([
    { name: "", address: "" },
  ]);

  const [signature, setSignature] = useState(null);
  const [drawings, setDrawings] = useState([]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleInventorChange = (index, e) => {
    const newInventors = [...inventors];
    newInventors[index][e.target.name] = e.target.value;
    setInventors(newInventors);
  };

  const addInventor = () => {
    if (inventors.length < 15) {
      setInventors([...inventors, { name: "", address: "" }]);
    }
  };
const getSignatureLabel = () => {
  return formData.option
    ? `${formData.option} Principal Signature`
    : "Upload Signature";
};
  const handleSubmit = (e) => {
    e.preventDefault();

    const completeData = {
      ...formData,
      inventors,
      signature,
      drawings,
    };

    console.log("Final Data:", completeData);

    // Send to backend
    /*
    fetch("http://localhost:8080/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(completeData),
    });
    */
  };

  return (
    
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold mb-6 text-center">
       Welcome to the Patent Application Generator! Please fill out the form below to create your patent application document.
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        {/* Option */}
        <select
          name="option"
          onChange={handleChange}
          className="w-full border p-3 rounded"
        >
          <option value="">Select Option</option>
          <option>KRCE</option>
          <option>KRCT</option>
          <option>MKCE</option>
        </select>

        {/* Title */}
        <input
          type="text"
          name="title"
          placeholder="Title"
          onChange={handleChange}
          className="w-full border p-3 rounded"
          required
        />

        {/* Applicant Details */}
        <input
          type="text"
          name="applicantName"
          placeholder="Applicant Name"
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <textarea
          name="applicantAddress"
          placeholder="Applicant Address"
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        {/* Inventors */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Inventors</h2>

          {inventors.map((inv, index) => (
            <div key={index} className="border p-4 mb-3 rounded">
              <input
                type="text"
                name="name"
                placeholder={`Inventor ${index + 1} Name`}
                onChange={(e) => handleInventorChange(index, e)}
                className="w-full border p-2 mb-2 rounded"
              />
              <textarea
                name="address"
                placeholder={`Inventor ${index + 1} Address`}
                onChange={(e) => handleInventorChange(index, e)}
                className="w-full border p-2 rounded"
              />
            </div>
          ))}

          <button
            type="button"
            onClick={addInventor}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Add Inventor
          </button>
        </div>

        {/* Communication */}
        <input
          type="text"
          name="addressForService"
          placeholder="Address for Service"
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <input
          type="email"
          name="email"
          placeholder="Email ID"
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        <input
          type="text"
          name="contactNumber"
          placeholder="Contact Number"
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        {/* Date */}
        <input
          type="date"
          name="date"
          onChange={handleChange}
          className="w-full border p-3 rounded"
        />

        {/* Large Sections */}
        {[
          "technicalField",
          "background",
          "objective",
          "summary",
          "briefDescription",
          "detailedDescription",
          "claims",
          "abstract",
        ].map((field) => (
          <textarea
            key={field}
            name={field}
            placeholder={field.toUpperCase()}
            onChange={handleChange}
            className="w-full border p-3 rounded"
            rows="4"
          />
        ))}
{/* Signature Upload */}
<div>
  <label className="block mb-2 font-medium">
    {getSignatureLabel()}
  </label>

  <input
    type="file"
    accept="image/*"
    onChange={(e) => setSignature(e.target.files[0])}
    className="border p-2 rounded w-full"
  />
</div>

        {/* Drawing Upload */}
        <div>
          <label className="block mb-2 font-medium">
            Upload Drawing Sheets (1-9)
          </label>
          <input
            type="file"
            multiple
            onChange={(e) => setDrawings([...e.target.files])}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full bg-green-600 text-white p-3 rounded text-lg"
        >
          Generate Document
        </button>
      </form>
    </div>
  );
};

export default PatentForm;