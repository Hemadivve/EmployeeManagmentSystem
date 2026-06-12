import axios from "axios";
import { useState, useEffect } from "react";

function SearchEmployees() {

  const [name, setName] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [status, setStatus] = useState("All");

  const [sortBy, setSortBy] = useState("id");
  const [sortDir, setSortDir] = useState("asc");

  const [page, setPage] = useState(0);
  const [size] = useState(5);

const [totalPages, setTotalPages] = useState(0);

  const [employees, setEmployees] = useState([]);

  // =========================
  // SEARCH EMPLOYEES
  // =========================

  const searchEmployees = async () => {

    try {

      const response = await axios.get(
        "http://localhost:8080/employees/search",
        {
         params: {
         name: name || undefined,
         fromDate: fromDate || undefined,
         toDate: toDate || undefined,
         status,
         sortBy,
         sortDir,
         page,
         size
},
          auth: {
            username: "admin",
            password: "admin123"
          }
        }
      );

      setEmployees(response.data.content || []);
      setTotalPages(response.data.totalPages || 0);

    } catch (error) {

      console.log(error);

    }
  };

  // =========================
  // AUTO SEARCH
  // =========================

useEffect(() => {
  searchEmployees();
}, [
  name,
  fromDate,
  toDate,
  status,
  sortBy,
  sortDir
]);

  // =========================
  // STYLES
  // =========================

  const pageStyle = {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #141E30, #243B55)",
    padding: "40px",
    fontFamily: "Arial, sans-serif"
  };

  const titleStyle = {
    textAlign: "center",
    color: "white",
    marginBottom: "30px",
    fontSize: "36px"
  };

  const searchContainer = {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    justifyContent: "center",
    marginBottom: "30px"
  };

  const inputStyle = {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    minWidth: "180px",
    fontSize: "14px"
  };

  const selectStyle = {
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    minWidth: "180px",
    fontSize: "14px",
    backgroundColor: "white"
  };

  const employeeGrid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "20px"
  };

  const cardStyle = {
    backgroundColor: "white",
    borderRadius: "15px",
    padding: "20px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.2)"
  };

  const employeeName = {
    color: "#243B55",
    marginBottom: "15px"
  };

  const statusStyle = (status) => ({
    display: "inline-block",
    padding: "8px 15px",
    borderRadius: "20px",
    color: "white",
    fontWeight: "bold",
    marginTop: "10px",
    backgroundColor:
      status === "Active"
        ? "#16a34a"
        : "#dc2626"
  });

  const noDataStyle = {
    textAlign: "center",
    color: "white",
    fontSize: "22px",
    marginTop: "30px"
  };
  const tableStyle = {
  width: "100%",
  borderCollapse: "collapse",
  backgroundColor: "white",
  borderRadius: "10px",
  overflow: "hidden"
};

const thStyle = {
  backgroundColor: "#243B55",
  color: "white",
  padding: "12px",
  textAlign: "left"
};

const tdStyle = {
  padding: "12px",
  borderBottom: "1px solid #ddd"
};

const paginationStyle = {
  marginTop: "20px",
  display: "flex",
  justifyContent: "center",
  gap: "10px"
};

const pageButton = {
  padding: "10px 20px",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
  backgroundColor: "#243B55",
  color: "white"
};
  return (
    <div style={pageStyle}>

      <h1 style={titleStyle}>
        Employee Search Dashboard
      </h1>

      {/* SEARCH SECTION */}

      <div style={searchContainer}>

        <input
          style={inputStyle}
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          style={inputStyle}
          type="date"
          value={fromDate}
          onChange={(e) => setFromDate(e.target.value)}
        />

        <input
          style={inputStyle}
          type="date"
          value={toDate}
          onChange={(e) => setToDate(e.target.value)}
        />

        {/* STATUS */}

        <select
          style={selectStyle}
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>

        {/* SORT FIELD */}

        <select
          style={selectStyle}
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="id">ID</option>
          <option value="name">Name</option>
          <option value="salary">Salary</option>
          <option value="hireDate">Hire Date</option>
        </select>

        {/* SORT DIRECTION */}

        <select
          style={selectStyle}
          value={sortDir}
          onChange={(e) => setSortDir(e.target.value)}
        >
          <option value="asc">Ascending</option>
          <option value="desc">Descending</option>
        </select>

      </div>

      {/* RESULTS */}

{employees.length === 0 ? (

  <div style={noDataStyle}>
    No Employees Found
  </div>

) : (

  <>
    <table style={tableStyle}>

      <thead>
        <tr>
          <th style={thStyle}>ID</th>
          <th style={thStyle}>Name</th>
          <th style={thStyle}>Email</th>
          <th style={thStyle}>Salary</th>
          <th style={thStyle}>Hire Date</th>
          <th style={thStyle}>Status</th>
        </tr>
      </thead>

      <tbody>

        {employees.map((emp) => (

          <tr key={emp.id}>

            <td style={tdStyle}>{emp.id}</td>

            <td style={tdStyle}>{emp.name}</td>

            <td style={tdStyle}>{emp.email}</td>

            <td style={tdStyle}>₹{emp.salary}</td>

            <td style={tdStyle}>{emp.hireDate}</td>

            <td style={tdStyle}>
              <span style={statusStyle(emp.status)}>
                {emp.status}
              </span>
            </td>

          </tr>

        ))}

      </tbody>

    </table>

    {/* PAGINATION */}

    <div style={paginationStyle}>

      <button
        style={pageButton}
        disabled={page === 0}
        onClick={() => setPage(page - 1)}
      >
        Previous
      </button>

      <span
        style={{
          color: "white",
          fontSize: "18px"
        }}
      >
        Page {page + 1} of {totalPages}
      </span>

      <button
        style={pageButton}
        disabled={page + 1 >= totalPages}
        onClick={() => setPage(page + 1)}
      >
        Next
      </button>

    </div>

  </>

)}

    </div>
  );
}

export default SearchEmployees;