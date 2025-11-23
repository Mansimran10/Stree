import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { IoFlower } from "react-icons/io5";
export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();
  function handleEmail(e) {
    setEmail(e.target.value);
  }
  function handleName(e) {
    setName(e.target.value);
  }
  function handlePass(e) {
    setPass(e.target.value);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    let response = await fetch("http://localhost:3000/user/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password: pass,
      }),
    });
    let data = await response.json();
    if (response.status === 201) {
      alert(data.message); // "User Created"
      navigate("/"); // signup ke baad login page
    } else {
      alert("Signup failed");
      console.log(data);
    }
  }
  return (
    <>
      <div class="SignupMain">
        <div class="signupform">
          <div style={{ marginBottom: "40px" }}>
            <h1
              style={{
                fontSize: "40px",
              }}
            >
              <b>
                Welcome to STREE
                <IoFlower style={{ color: "#FF78AC" }}></IoFlower>
              </b>
            </h1>
          </div>
          <form onSubmit={handleSubmit}>
            <div class="mb-3">
              <label for="name" class="form-label">
                Name
              </label>
              <input
                type="text"
                class="form-control"
                id="exampleInputPassword1"
                onChange={handleName}
                style={{
                  color: "#FF78AC",
                }}
              />
            </div>
            <div class="mb-3">
              <label for="exampleInputEmail1" class="form-label">
                Email address
              </label>
              <input
                type="email"
                class="form-control"
                id="exampleInputEmail1"
                aria-describedby="emailHelp"
                onChange={handleEmail}
                style={{
                  color: "#FF78AC",
                }}
              />

              <div id="emailHelp" class="form-text">
                We'll never share your email with anyone else.
              </div>
            </div>

            <div class="mb-3">
              <label for="exampleInputPassword1" class="form-label">
                Password
              </label>
              <input
                type="password"
                class="form-control"
                id="exampleInputPassword1"
                onChange={handlePass}
                style={{
                  color: "#FF78AC",
                }}
              />
            </div>

            <button
              type="submit"
              class="btn "
              style={{
                backgroundColor: "#FF78AC",
                width: "190px",
                marginLeft: "20%",
              }}
            >
              Sign Up
            </button>
          </form>
        </div>
        <div style={{ marginTop: "30px", marginBottom: "50px" }}>
          <img src="./image/img9.png" style={{ height: "650px" }}></img>
        </div>
      </div>
    </>
  );
}
