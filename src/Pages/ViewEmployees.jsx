import axios from "axios";
import { useEffect, useState } from "react";

function ViewEmployees() {

  const [employees, setEmployees] = useState([]);

  useEffect(() => {

    fetchEmployees();

  }, []);

  const fetchEmployees = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/employees",
        {
          auth: {
            username: "admin",
            password: "admin123"
          }
        }
      );

      console.log(response.data);

      setEmployees(response.data);

    } catch (error) {

      console.log(error);

      alert("Error Fetching Employees");
    }
  };

  return (

    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(to right, #fc466b, #3f5efb)",
        padding: "50px",
        fontFamily: "Poppins, sans-serif"
      }}
    >

      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          backgroundColor: "white",
          borderRadius: "25px",
          padding: "40px",
          boxShadow: "0px 10px 30px rgba(0,0,0,0.25)"
        }}
      >

        <h1
          style={{
            textAlign: "center",
            color: "#3f5efb",
            marginBottom: "35px",
            fontSize: "40px",
            fontWeight: "bold"
          }}
        >
          View Employees
        </h1>

        <div
          style={{
            overflowX: "auto"
          }}
        >

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              overflow: "hidden",
              borderRadius: "15px"
            }}
          >

            <thead>

              <tr
                style={{
                  background:
                    "linear-gradient(to right, #fc466b, #3f5efb)",
                  color: "white"
                }}
              >

                <th
                  style={{
                    padding: "18px",
                    fontSize: "18px"
                  }}
                >
                  ID
                </th>

                <th
                  style={{
                    padding: "18px",
                    fontSize: "18px"
                  }}
                >
                  Name
                </th>

                <th
                  style={{
                    padding: "18px",
                    fontSize: "18px"
                  }}
                >
                  Email
                </th>

                <th
                  style={{
                    padding: "18px",
                    fontSize: "18px"
                  }}
                >
                  Salary
                </th>

              </tr>

            </thead>

            <tbody>

              {
                employees.length > 0 ? (

                  employees.map((employee, index) => (

                    <tr
                      key={employee.id}
                      style={{
                        backgroundColor:
                          index % 2 === 0
                            ? "#f9fafb"
                            : "#ffffff",
                        textAlign: "center",
                        transition: "0.3s"
                      }}
                      onMouseOver={(e) => {
                        e.currentTarget.style.backgroundColor =
                          "#e0e7ff";
                      }}
                      onMouseOut={(e) => {
                        e.currentTarget.style.backgroundColor =
                          index % 2 === 0
                            ? "#f9fafb"
                            : "#ffffff";
                      }}
                    >

                      <td
                        style={{
                          padding: "18px",
                          fontSize: "16px",
                          color: "#374151",
                          fontWeight: "bold"
                        }}
                      >
                        {employee.id}
                      </td>

                      <td
                        style={{
                          padding: "18px",
                          fontSize: "16px",
                          color: "#374151"
                        }}
                      >
                        {employee.name}
                      </td>

                      <td
                        style={{
                          padding: "18px",
                          fontSize: "16px",
                          color: "#374151"
                        }}
                      >
                        {employee.email}
                      </td>

                      <td
                        style={{
                          padding: "18px",
                          fontSize: "16px",
                          color: "#374151",
                          fontWeight: "bold"
                        }}
                      >
                        ₹{employee.salary}
                      </td>

                    </tr>
                  ))

                ) : (

                  <tr>

                    <td
                      colSpan="4"
                      style={{
                        padding: "25px",
                        textAlign: "center",
                        fontSize: "20px",
                        color: "#fc466b",
                        fontWeight: "bold"
                      }}
                    >
                      No Employees Found
                    </td>

                  </tr>
                )
              }

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default ViewEmployees;