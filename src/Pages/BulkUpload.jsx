import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function BulkUpload() {

  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const uploadFile = async () => {

  if (!file) {h
    alert("Please select an Excel file.");
    return;
  }

  const formData = new FormData();
  formData.append("file", file);

  try {

    setLoading(true);

    const response = await axios.post(
      "http://localhost:8080/employees/bulk-upload",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data"
        },
        auth: {
          username: "admin",
          password: "admin123"
        }
      }
    );

    console.log(response.data);

    alert(response.data.message);

    // If backend returns jobId, show async progress page
    const jobId = response?.data?.jobId ?? response?.data?.jobID ?? response?.data?.id;

    if (jobId) {
      navigate(`/upload-status/${jobId}`);
      return;
    }

    // Fallback: Go back to dashboard
    navigate("/dashboard");


    console.log(error);

    alert("Upload failed.");

  } finally {

    setLoading(false);

  }
};

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#1e293b,#334155)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Poppins"
      }}
    >

      <div
        style={{
          width: "550px",
          background: "white",
          borderRadius: "20px",
          padding: "40px",
          boxShadow: "0 15px 35px rgba(0,0,0,0.3)"
        }}
      >

        <div
          style={{
            textAlign: "center",
            marginBottom: "30px"
          }}
        >

          <i
            className="bi bi-file-earmark-excel-fill"
            style={{
              fontSize: "60px",
              color: "green"
            }}
          ></i>

          <h2 style={{ marginTop: "15px" }}>
            Bulk Employee Upload
          </h2>

          <p style={{ color: "gray" }}>
            Upload an Excel (.xlsx/.xls) file containing employee details.
          </p>

        </div>

        <div
          style={{
            border: "2px dashed #4CAF50",
            padding: "40px",
            borderRadius: "15px",
            textAlign: "center",
            marginBottom: "30px"
          }}
        >

          <input
            type="file"
            accept=".xlsx,.xls"
            className="form-control"
            onChange={(e) => setFile(e.target.files[0])}
          />

          {file && (

            <p
              style={{
                marginTop: "20px",
                color: "green",
                fontWeight: "bold"
              }}
            >
              Selected File:
              <br />
              {file.name}
            </p>

          )}

        </div>

        <button
          className="btn btn-success w-100"
          onClick={uploadFile}
          disabled={loading}
          style={{
            padding: "14px",
            fontSize: "18px"
          }}
        >
          {loading ? "Starting Upload..." : "Upload Employees"}
        </button>

        <button
          className="btn btn-secondary w-100 mt-3"
          onClick={() => navigate("/dashboard")}
          disabled={loading}
        >
          Back to Dashboard
        </button>

      </div>

    </div>

  );
}

export default BulkUpload;