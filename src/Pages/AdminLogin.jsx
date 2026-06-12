import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminLogin() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loginAdmin = async () => {

    try {

      const response = await axios.post(
        "http://localhost:8080/admin/login",
        {
          email: email,
          password: password
        }
      );

      if (response.data) {

        alert("Admin Login Successful");

        localStorage.setItem(
          "isAdminLoggedIn",
          "true"
        );

        localStorage.setItem(
          "admin",
          JSON.stringify(response.data)
        );

        navigate("/dashboard");

      } else {

        alert("Invalid Admin Credentials");

      }

    } catch (error) {

      console.log(error);

      alert("Invalid Admin Credentials");

    }

  };

  return (

    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background:
          "linear-gradient(to right, #141e30, #243b55)"
      }}
    >

      <div
        style={{
          width: "420px",
          backgroundColor: "white",
          borderRadius: "25px",
          overflow: "hidden",
          boxShadow:
            "0px 10px 30px rgba(0,0,0,0.4)"
        }}
      >

        <div
          style={{
            background:
              "linear-gradient(to right, #ff512f, #dd2476)",
            padding: "35px",
            textAlign: "center",
            color: "white"
          }}
        >

          <h1>
            <i className="bi bi-person-circle"></i>
            {" "}Admin Login
          </h1>

          <p>Employee Management System</p>

        </div>

        <div
          style={{
            padding: "35px"
          }}
        >

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "20px",
              borderRadius: "10px",
              border: "1px solid lightgray",
              fontSize: "16px"
            }}
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            style={{
              width: "100%",
              padding: "15px",
              marginBottom: "25px",
              borderRadius: "10px",
              border: "1px solid lightgray",
              fontSize: "16px"
            }}
          />

          <button
            onClick={loginAdmin}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "10px",
              background:
                "linear-gradient(to right, #ff512f, #dd2476)",
              color: "white",
              fontSize: "18px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Login <i className="bi bi-box-arrow-in-right"></i>
          </button>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;