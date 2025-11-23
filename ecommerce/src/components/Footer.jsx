import { FaInstagram } from "react-icons/fa";
import { FaFacebookSquare } from "react-icons/fa";
import { FaSquareTwitter } from "react-icons/fa6";
import { FaWhatsapp } from "react-icons/fa6";
import { CiPhone } from "react-icons/ci";
import { IoFlower } from "react-icons/io5";
import { FaHeart } from "react-icons/fa";
export default function Footer() {
  return (
    <>
      <div
        className="footer"
        style={{
          backgroundColor: "black",
          color: "white",
          height: "500px",
          marginTop: "30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "-moz-initial",

          alignContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            paddingLeft: "30%",
            gap: "80px",
            paddingTop: "45px",
            fontSize: "40px",
          }}
        >
          <a>
            <FaInstagram />
          </a>
          <a>
            <FaFacebookSquare />
          </a>
          <a>
            <FaSquareTwitter />
          </a>
          <a>
            <FaWhatsapp />
          </a>
          <a>
            <CiPhone />
          </a>
        </div>
        <div
          style={{
            marginTop: "50px",
            paddingLeft: "70px",
            paddingRight: "70px",
          }}
        >
          <p style={{ textAlign: "justify" }}>
            Stree is your one-stop destination for fashion that speaks elegance,
            charm, and power. We curate a stunning range of women’s clothing,
            jewelry, and heels designed to highlight every shade of your
            personality. Whether you want chic outfits for everyday wear,
            sparkling jewelry for special occasions, or stylish heels to
            complete your look — Stree has it all. Our collection blends comfort
            with trend, tradition with modernity, so every woman feels
            confident, beautiful. Step into the world of Stree and elevate your
            fashion journey today!
          </p>
        </div>
        <div
          style={{
            paddingLeft: "40%",
            display: "flex",
            gap: "3px",
            marginTop: "20px",
          }}
        >
          <h1>
            <IoFlower />
          </h1>
          <h1
            style={{
              color: "#FF78AC",
              fontSize: "85px",
            }}
          >
            {" "}
            <b>स्त्री</b>
          </h1>
          <h1>
            <IoFlower />
          </h1>
        </div>
        <div style={{ paddingLeft: "43%" }}>
          <p style={{ fontSize: "20px" }}>INDIA | भारत</p>
        </div>
        <div style={{ paddingLeft: "36%" }}>
          <p>© 2025 Stree. All Rights Reserved To Mansimran</p>
        </div>
      </div>
    </>
  );
}
