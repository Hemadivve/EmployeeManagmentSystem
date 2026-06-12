import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function UploadStatus() {

    const { jobId } = useParams();

    const navigate = useNavigate();

    const [status, setStatus] = useState("PROCESSING");
    const [processedRecords, setProcessedRecords] = useState(0);
    const [successCount, setSuccessCount] = useState(0);
    const [failedCount, setFailedCount] = useState(0);

    useEffect(() => {

        const interval = setInterval(async () => {

            try {

                const response = await axios.get(

                    `http://localhost:8080/employees/upload-status/${jobId}`,

                    {
                        auth: {
                            username: "admin",
                            password: "admin123"
                        }
                    }

                );

                const data = response.data;

                setStatus(data.status);
                setProcessedRecords(data.processedRecords);
                setSuccessCount(data.successCount);
                setFailedCount(data.failedCount);

                if (data.status === "COMPLETED") {

                    clearInterval(interval);

                    alert("Bulk Upload Completed Successfully!");

                }

                if (data.status === "FAILED") {

                    clearInterval(interval);

                    alert("Bulk Upload Failed.");

                }

            } catch (err) {

                console.log(err);

            }

        }, 2000);

        return () => clearInterval(interval);

    }, [jobId]);

    return (

        <div
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg,#0f172a,#1e293b,#334155)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}
        >

            <div
                style={{
                    width: "550px",
                    background: "white",
                    padding: "40px",
                    borderRadius: "20px",
                    textAlign: "center",
                    boxShadow: "0px 10px 30px rgba(0,0,0,0.3)"
                }}
            >

                <h2>Bulk Upload Status</h2>

                <hr />

                <h4>Status</h4>

                <h3 style={{ color: "blue" }}>
                    {status}
                </h3>

                <br />

                <h5>
                    Processed Records : {processedRecords}
                </h5>

                <h5>
                    Successful Uploads : {successCount}
                </h5>

                <h5>
                    Failed Uploads : {failedCount}
                </h5>

                <br />

                {status === "PROCESSING" &&

                    <div className="spinner-border text-primary">

                    </div>

                }

                <br />
                <br />

                <button
                    className="btn btn-primary"
                    onClick={() => navigate("/dashboard")}
                >
                    Back to Dashboard
                </button>

            </div>

        </div>

    );

}

export default UploadStatus;