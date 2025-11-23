export default function OutfitOfDay({ display }) {
  return (
    <>
      <div
        style={{
          display: display,
          flexDirection: "column",
          marginTop: "60px",
          paddingLeft: "160px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "70px", paddingLeft: "25%" }}>Ideas Corner</h1>
        </div>

        <div style={{ display: "flex", marginTop: "40px", gap: "20px" }}>
          <img
            src="./image2/img8.jpg"
            style={{ height: "340px", width: "300px" }}
          ></img>
          <img
            src="./image2/img9.jpg"
            style={{ height: "340px", width: "300px" }}
          ></img>
          <img
            src="./image2/img10.jpg"
            style={{ height: "340px", width: "300px" }}
          ></img>
        </div>

        <div style={{ display: "flex", gap: "20px" }}>
          <img
            src="./image2/img11.jpg"
            style={{ height: "340px", width: "300px" }}
          ></img>
          <img
            src="./image2/img12.jpg"
            style={{ height: "340px", width: "300px" }}
          ></img>
          <img
            src="./image2/img13.jpg"
            style={{ height: "340px", width: "300px" }}
          ></img>
        </div>
      </div>
    </>
  );
}
