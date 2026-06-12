import axios from "axios";
import { useEffect, useState } from "react";

function EmployeeLifecycleDashboard() {

  const [employees, setEmployees] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  const loadEmployees = async (pageNumber) => {

    try {

      const response = await axios.get(
        `http://localhost:8080/employees/paginated?page=${pageNumber}&size=5`,
        {
          auth: {
            username: "admin",
            password: "admin123"
          }
        }
      );

      console.log("Pagination Response:", response.data);

      setEmployees(response.data.content || []);
      setTotalPages(response.data.totalPages || 1);

    } catch (error) {

      console.error("Error loading employees:", error);
      setEmployees([]);
    }
  };

  useEffect(() => {
    loadEmployees(page);
  }, [page]);

  return (

    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background:
          "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        fontFamily: "Arial, sans-serif"
      }}
    >

      <h2
        style={{
          textAlign: "center",
          color: "white",
          marginBottom: "30px",
          fontSize: "40px",
          letterSpacing: "1px"
        }}
      >
        Employee Lifecycle Dashboard
      </h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "white",
          borderRadius: "15px",
          overflow: "hidden",
          boxShadow: "0px 5px 20px rgba(0,0,0,0.25)"
        }}
      >

        <thead
          style={{
            background:
              "linear-gradient(to right, #667eea, #764ba2)",
            color: "white"
          }}
        >
          <tr>
            <th style={{ padding: "15px" }}>ID</th>
            <th style={{ padding: "15px" }}>Name</th>
            <th style={{ padding: "15px" }}>Hire Date</th>
            <th style={{ padding: "15px" }}>End Date</th>
            <th style={{ padding: "15px" }}>Status</th>
          </tr>
        </thead>

        <tbody>

          {employees.length === 0 ? (

            <tr>
              <td
                colSpan="5"
                style={{
                  padding: "20px",
                  textAlign: "center"
                }}
              >
                No Employees Found
              </td>
            </tr>

          ) : (

            employees.map((emp) => (

              <tr
                key={emp.id}
                style={{
                  textAlign: "center",
                  borderBottom: "1px solid #ddd"
                }}
              >
                <td style={{ padding: "12px" }}>
                  {emp.id}
                </td>

                <td style={{ padding: "12px" }}>
                  {emp.name}
                </td>

                <td style={{ padding: "12px" }}>
                  {emp.hireDate || "Not Assigned"}
                </td>

                <td style={{ padding: "12px" }}>
                  {emp.endDate || "Not Assigned"}
                </td>

                <td
                  style={{
                    padding: "12px",
                    fontWeight: "bold",
                    color:
                      emp.endDate &&
                      new Date(emp.endDate) >= new Date()
                        ? "green"
                        : "red"
                  }}
                >
                  {emp.endDate &&
                  new Date(emp.endDate) >= new Date()
                    ? "Active"
                    : "Inactive"}
                </td>
              </tr>

            ))

          )}

        </tbody>

      </table>

      <div
        style={{
          marginTop: "25px",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: "15px"
        }}
      >

        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#667eea",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Previous
        </button>

        <span
          style={{
            color: "white",
            fontSize: "18px",
            fontWeight: "bold"
          }}
        >
          Page {page + 1} of {totalPages}
        </span>

        <button
          disabled={page + 1 >= totalPages}
          onClick={() => setPage(page + 1)}
          style={{
            padding: "10px 20px",
            border: "none",
            borderRadius: "8px",
            backgroundColor: "#667eea",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold"
          }}
        >
          Next
        </button>

      </div>

    </div>
  );
}

export default EmployeeLifecycleDashboard;