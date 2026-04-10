import { useState } from "react";

function App() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: ""
  });

  const [msg, setMsg] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let res = await fetch("http://127.0.0.1:8000/api/api/form/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      let data = await res.json();
      setMsg(data.message);

    } catch {
      setMsg("Error connecting backend");
    }
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#f5f5f5"
    }}>

      <div style={{
        background: "white",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 0 10px rgba(0,0,0,0.1)",
        width: "300px",
        textAlign: "center"
      }}>

        <h2>Smart Form</h2>

        <form onSubmit={handleSubmit}>

          <input
            name="name"
            placeholder="Name"
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", marginTop: "10px" }}
          />

          <input
            name="email"
            placeholder="Email"
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", marginTop: "10px" }}
          />

          <input
            name="phone"
            placeholder="Phone"
            onChange={handleChange}
            style={{ width: "100%", padding: "8px", marginTop: "10px" }}
          />

          <button
            type="submit"
            style={{
              marginTop: "15px",
              padding: "10px",
              width: "100%",
              background: "blue",
              color: "white",
              border: "none"
            }}
          >
            Submit
          </button>
        </form>

        <p style={{ marginTop: "10px", color: "green" }}>{msg}</p>

      </div>
    </div>
  );
}

export default App;