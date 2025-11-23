import Carousel from "./Carousel";
import HotDeal from "./HotDeal";
import OutfitOfDay from "./OutfitOfDay";
import OutfitOfDayButton from "./OutfitOfDayButton";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function Home() {
  const navigate = useNavigate();
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Login First");
      navigate("/"); // redirect if already logged in
    }
  }, [navigate]);
  const [display, setDisplay] = useState("none");
  const [InnerText, setText] = useState("Ideas Corner");
  function Display() {
    if (InnerText == "Ideas Corner") {
      setDisplay("flex");
      setText("Hide Corner ^");
    } else {
      setDisplay("none");
      setText("Ideas Corner");
    }
  }
  return (
    <>
      <div
        className="HomeDiv"
        style={{
          marginTop: "40px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div className="Home1" style={{ display: "flex" }}>
          <div className="Home1A" style={{ paddingTop: "10%" }}>
            <h1 style={{ fontSize: "70px" }}>ELevate Your Fashion With</h1>
            <div style={{ display: "flex", gap: "20px", paddingLeft: "22%" }}>
              <div>
                <h1
                  style={{
                    color: "#FF78AC",
                    fontSize: "85px",
                  }}
                >
                  {" "}
                  <b>स्त्री</b>
                </h1>
              </div>
              <div>
                <button
                  type="button"
                  class="btn btn-info"
                  style={{ width: "80px", marginTop: "40px" }}
                >
                  Info
                </button>
              </div>
            </div>
          </div>
          <div className="Home1B">
            <img src="./image/img.jpg" style={{ maxWidth: "800px" }}></img>
          </div>
        </div>

        <Carousel></Carousel>
        <HotDeal></HotDeal>
        <OutfitOfDayButton
          func={Display}
          InnerText={InnerText}
        ></OutfitOfDayButton>
        <OutfitOfDay display={display}></OutfitOfDay>
      </div>
    </>
  );
}
