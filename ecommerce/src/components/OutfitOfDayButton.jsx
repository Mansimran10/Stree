import { IoFlower } from "react-icons/io5";
export default function OutfitOfDayButton({ func, InnerText }) {
  return (
    <>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginLeft: "50px",
          marginRight: "50px",
          paddingLeft: "100px",
          paddingRight: "100px",
          marginTop: "100px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            fontSize: "60px",
            marginBottom: "20px",
          }}
        >
          Fashion That Reflects You
        </h1>

        <div>
          <div
            style={{
              textAlign: "justify",
              fontSize: "20px",
              paddingLeft: "40px",
              paddingRight: "40px",
              marginTop: "20px",
            }}
          >
            <p>
              Fashion is not just about wearing the latest trends, it’s about
              embracing your individuality with confidence. At Stree, we believe
              every woman deserves to feel beautiful, powerful, and comfortable
              in her own skin. The right outfit can transform your mood, elevate
              your confidence, and let your personality shine. While timeless
              essentials like a crisp white shirt or a little black dress are
              always reliable, don’t hesitate to experiment with bold colors,
              chic accessories, and unique styles that reflect your aura. True
              fashion is about balance — mixing comfort with elegance,
              simplicity with charm, and trends with your personal touch. And
              above all, the most radiant accessory you can ever wear is your
              smile, because it never goes out of style.
            </p>
          </div>
          <div
            style={{
              paddingLeft: "40%",
              display: "flex",
              gap: "4px",
              marginTop: "0",
            }}
          >
            <button
              type="button"
              className="btnOutfit"
              style={{
                backgroundColor: "#FF78AC",
                width: "170px",
                height: "50px",
                marginTop: "10px",
                borderRadius: "10px",
              }}
              onClick={func}
            >
              {InnerText}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
