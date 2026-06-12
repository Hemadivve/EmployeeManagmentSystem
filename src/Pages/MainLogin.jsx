import { useNavigate } from "react-router-dom";

function MainLogin() {

  const navigate = useNavigate();

  const cardStyle = {
    width: "320px",
    height: "260px",
    borderRadius: "25px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    cursor: "pointer",
    color: "white",
    transition: "0.3s",
    boxShadow: "0px 10px 30px rgba(0,0,0,0.4)"
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg,#0f172a,#1e3a8a,#0f172a)",
        fontFamily: "Poppins, sans-serif",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "40px"
      }}
    >

      {/* HEADER */}

      <div
        style={{
          textAlign: "center",
          color: "white",
          marginTop: "20px"
        }}
      >
        <div
          style={{
            fontSize: "60px"
          }}
        >
          👥
        </div>

        <h1
          style={{
            fontSize: "50px",
            marginBottom: "10px",
            fontWeight: "bold"
          }}
        >
          Employee Management System
        </h1>

        <p
          style={{
            color: "#cbd5e1",
            fontSize: "18px"
          }}
        >
         
        </p>
      </div>

      {/* LOGIN CARDS */}

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "50px",
          flexWrap: "wrap"
        }}
      >

        {/* ADMIN LOGIN */}

        <div
          style={{
            ...cardStyle,
            background:
              "linear-gradient(135deg,#2563eb,#7c3aed)"
          }}
          onClick={() => navigate("/admin-login")}
          onMouseOver={(e) => {
            e.currentTarget.style.transform =
              "translateY(-10px)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform =
              "translateY(0px)";
          }}
        >
          <div
            style={{
              fontSize: "70px",
              marginBottom: "20px"
            }}
          >
            👨‍💼
          </div>

          <h2>Admin Login</h2>

          <p
            style={{
              color: "#e2e8f0"
            }}
          >
            Manage Employees & Records
          </p>

          <button
            style={{
              marginTop: "-5px",
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              border: "none",
              fontSize: "25px",
              cursor: "pointer"
            }}
          >
            →
          </button>
        </div>

        {/* EMPLOYEE LOGIN */}

        <div
          style={{
            ...cardStyle,
            background:
              "linear-gradient(135deg,#14b8a6,#22c55e)"
          }}
          onClick={() => navigate("/employee-login")}
          onMouseOver={(e) => {
            e.currentTarget.style.transform =
              "translateY(-10px)";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform =
              "translateY(0px)";
          }}
        >
          <div
            style={{
              fontSize: "70px",
              marginBottom: "20px"
            }}
          >
            👨‍💻
          </div>

          <h2>Employee Login</h2>

          <p
            style={{
              color: "#e2e8f0"
            }}
          >
            Access Your Employee Profile
          </p>

          <button
            style={{
              marginTop: "-5px",
              width: "60px",
              height: "60px",
              borderRadius: "50%",
              border: "none",
              fontSize: "25px",
              cursor: "pointer"
            }}
          >
            →
          </button>
        </div>

      </div>

      {/* FEATURES BAR */}

      <div
        style={{
          background: "rgba(255,255,255,0.08)",
          borderRadius: "20px",
          padding: "25px",
          marginTop: "50px",
          color: "white"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-around",
            flexWrap: "wrap",
            gap: "20px"
          }}
        >

          <div style={{ textAlign: "center" }}>
            <h4>🔒 Data Security</h4>
            <small>
              Advanced protection for employee data
            </small>
          </div>

          <div style={{ textAlign: "center" }}>
            <h4>👥 Easy Management</h4>
            <small>
              Manage employees efficiently
            </small>
          </div>

          <div style={{ textAlign: "center" }}>
            <h4>📈 Performance Tracking</h4>
            <small>
              Analyze workforce productivity
            </small>
          </div>

          <div style={{ textAlign: "center" }}>
            <h4>🕒 24/7 Support</h4>
            <small>
              Continuous system availability
            </small>
          </div>

        </div>
      </div>

      {/* FOOTER */}

      <div
        style={{
          textAlign: "center",
          color: "#94a3b8",
          marginTop: "25px"
        }}
      >
        © 2026 Employee Management System
      </div>

    </div>
  );
}

export default MainLogin;