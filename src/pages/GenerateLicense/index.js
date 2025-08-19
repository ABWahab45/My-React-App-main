import React, { useState } from "react";
import { generateLicense } from "../../Api/admin"; 
import Swal from 'sweetalert2';

const GenerateLicense = () => {
  const [licenseCode, setLicenseCode] = useState("");
  const [formData, setformData] = useState({
    licenseType: "OneTime",
    hardwareKey: "",
    licenseKey: "",
    clientName: "",
    productName: "",
    startDate: "",
    expiryDate: ""
  });

  const handleChange = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await generateLicense(formData);
    console.log("API Response:", result);

    if (result.ok) {
      Swal.fire({
        position: "top",
        icon: "success",
        title: "License generated successfully!",
        showConfirmButton: false,
        timer: 1500
      });
      setLicenseCode(result.licenseCode);
    } else {
      alert(result?.message || "Failed to generate license.");
    }
  };

  return (
    <div className="container mt-4">
      <div className="card shadow p-4">
        <h3 className="mb-4 pt-5">Generate License</h3>

        <form onSubmit={handleSubmit} className="row g-3">
          <div className="col-md-12">
            <label className="form-label">Hardware Key</label>
            <input
              type="text"
              className="form-control"
              name="hardwareKey"
              value={formData.hardwareKey}
              onChange={handleChange}
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">License Type</label>
            <input
              type="text"
              className="form-control"
              name="licenseType"  
              value={formData.licenseType}
              readOnly
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">Start Date</label>
            <input
              type="date"
              className="form-control"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-3">
            <label className="form-label">Expiry Date</label>
            <input
              type="date"
              className="form-control"
              name="expiryDate"
              value={formData.expiryDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Product Name</label>
            <input
              type="text"
              className="form-control"
              name="productName"
              value={formData.productName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-md-6">
            <label className="form-label">Client Name</label>
            <input
              type="text"
              className="form-control"
              name="clientName" 
              value={formData.clientName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="col-12 mt-4">
            <button type="submit" className="btn btn-primary">Generate License</button>
          </div>
        </form>
        {licenseCode && (
            <div className="mt-4">
                    <label className="form-label">Generated License Key</label>
                    <div className="d-flex align-items-start gap-2">
                    <textarea
                        className="form-control"
                        rows="5"
                        value={licenseCode}
                        readOnly
                    ></textarea>
                    <button
                        type="button"
                        className="btn btn-outline-primary"
                        onClick={() => {
                        navigator.clipboard.writeText(licenseCode);
                        Swal.fire("License key copied!");
                        }}
                    >
                        Copy
                    </button>
                    </div>
                </div>
)}
                
      </div>
    </div>
  );
};

export default GenerateLicense;

