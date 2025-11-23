import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GoHeartFill } from "react-icons/go";
import { IoFlower } from "react-icons/io5";
export default function Login() {
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      navigate("/home"); // redirect if already logged in
    }
  }, [navigate]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  function handleEmail(e) {
    setEmail(e.target.value);
  }
  function handlePass(e) {
    setPassword(e.target.value);
  }
  async function handleSubmit(e) {
    e.preventDefault();
    let response = await fetch("http://localhost:3000/user/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });
    let data = await response.json();
    if (data.token) {
      localStorage.setItem("token", data.token); // ✅ store token
      alert(`Welcome Back..Happy Shopping`);
      navigate("/home");
    } else {
      alert("Login failed");
    }
  }
  return (
    <>
      <div className="loginMain">
        <div className="login">
          <div style={{ marginBottom: "40px" }}>
            <h1
              style={{
                fontSize: "40px",
              }}
            >
              <b>
                Welcome Back <IoFlower style={{ color: "#FF78AC" }}></IoFlower>
              </b>
            </h1>
          </div>
          {/* <div
            style={{
              marginBottom: "40px",
              display: "flex",
              gap: "8px",
              color: "#FF78AC",
            }}
          >
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
            <GoHeartFill />
          </div> */}
          <form onSubmit={handleSubmit}>
            <div class="mb-3 ">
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
              class="btn text-center"
              style={{
                backgroundColor: "#FF78AC",
                marginLeft: "20%",
                marginBottom: "20px",
                width: "190px",
              }}
            >
              Login
            </button>
            <div id="emailHelp" class="form-text" style={{ marginLeft: "20%" }}>
              Didn't Have Any Acount?
              <Link to="/signup">Signup</Link>
            </div>
          </form>
        </div>
        <div>
          <img src="./image/img8.jpg"></img>
        </div>
      </div>
    </>
  );
}
