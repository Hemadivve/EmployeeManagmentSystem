import axios from "axios";
import { useState } from "react";

function AddEmployee() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [salary, setSalary] = useState("");
  const [hireDate, setHireDate] = useState("");
  

  const addEmployee = async () => {
  
    const employee = {
      name,
      email,
      salary,
      password,
      hireDate,
    };

    console.log("Sending Employee:", employee);

    try {

      const response = await axios.post(
        "http://localhost:8080/employees",
        employee,
        {
          auth: {
            username: "admin",
            password: "admin123"
          }
        }
      );

      console.log(response.data);

      alert("Employee Added Successfully");

      // reset fields
      setName("");
      setEmail("");
      setSalary("");
      setHireDate("");
      

    } catch (error) {

      console.log(error);

      alert("Error Adding Employee");
    }
  };

 return (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      padding: "20px"
    }}
  >
    <div
      style={{
        width: "450px",
        backgroundColor: "#ffffff",
        padding: "40px",
        borderRadius: "15px",
        boxShadow: "0 10px 25px rgba(0,0,0,0.2)"
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#333",
          marginBottom: "30px"
        }}
      >
        Add Employee
      </h1>

      <input
        type="text"
        placeholder="Enter Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "16px",
          boxSizing: "border-box"
        }}
      />

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "16px",
          boxSizing: "border-box"
        }}
      />

      <input
  type="password"
  placeholder="Enter Password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  style={{
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "16px",
    boxSizing: "border-box"
  }}
/>

      <input
        type="number"
        placeholder="Enter Salary"
        value={salary}
        onChange={(e) => setSalary(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "16px",
          boxSizing: "border-box"
        }}
      />

      <label
        style={{
          display: "block",
          marginBottom: "5px",
          fontWeight: "bold",
          color: "#555"
        }}
      >
        Hire Date
      </label>

      <input
        type="date"
        value={hireDate}
        onChange={(e) => setHireDate(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "15px",
          border: "1px solid #ccc",
          borderRadius: "8px",
          fontSize: "16px",
          boxSizing: "border-box"
        }}
      />
       <label
        style={{
          display: "block",
          marginBottom: "5px",
          fontWeight: "bold",
          color: "#555"
        }}
      > 
      </label>

      

      <button
        onClick={addEmployee}
        style={{
          width: "100%",
          padding: "14px",
          backgroundColor: "#667eea",
          color: "white",
          border: "none",
          borderRadius: "8px",
          fontSize: "18px",
          fontWeight: "bold",
          cursor: "pointer"
        }}
      >
        Add Employee
      </button>
    </div>
  </div>
);
}

export default AddEmployee;