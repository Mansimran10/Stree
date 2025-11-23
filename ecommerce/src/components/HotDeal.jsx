export default function HotDeal() {
  return (
    <>
      <div
        className="hotDeal"
        style={{
          display: "flex",
          flexDirection: "column",
          marginTop: "60px",
        }}
      >
        <h1 className="text-center" style={{ fontSize: "60px" }}>
          Hot Deals For Our Women
        </h1>
        <div style={{ display: "flex" }}>
          <div>
            <img
              src="./image/img5.jpg"
              style={{ height: "460px", width: "340px" }}
            ></img>
          </div>
          <div>
            <img
              src="./image/img2.jpg"
              style={{ height: "460px", width: "340px" }}
            ></img>
          </div>
          <div>
            <img
              src="./image/img3.jpg"
              style={{ height: "460px", width: "340px" }}
            ></img>
          </div>
          <div>
            <img
              src="./image/img6.jpg"
              style={{ height: "460px", width: "340px" }}
            ></img>
          </div>
        </div>
      </div>
    </>
  );
}
