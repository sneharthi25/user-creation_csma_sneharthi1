import { useState } from "react";
import "./Forms.css";

function Form() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const user = { name, email, age: Number(age) };

    try {
      const response = await fetch("https://user-creation-csma-sneharthi2-1.onrender.com/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(`Error: ${data.error || "Something went wrong"}`);
        return;
      }

      alert("Profile Saved Successfully!");
      setName("");
      setEmail("");
      setAge("");
    } catch (error) {
      alert("Could not connect to server. Is the backend running?");
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h2>User Profile</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="number"
          placeholder="Enter Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <button type="submit">Save</button>
      </form>
      <h3>Profile Details</h3>
      <p><b>Name:</b> {name}</p>
      <p><b>Email:</b> {email}</p>
      <p><b>Age:</b> {age}</p>
    </div>
  );
}

export default Form;
