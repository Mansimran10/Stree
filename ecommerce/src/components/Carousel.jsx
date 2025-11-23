export default function Carousel() {
  return (
    <>
      <div
        id="carouselExampleCaptions"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        {/* Indicators */}
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
            aria-label="Slide 1"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="1"
            aria-label="Slide 2"
          ></button>
          <button
            type="button"
            data-bs-target="#carouselExampleCaptions"
            data-bs-slide-to="2"
            aria-label="Slide 3"
          ></button>
        </div>

        {/* Slides */}
        <div className="carousel-inner">
          {/* First Slide */}
          <div className="carousel-item active">
            <div
              style={{
                backgroundColor: "#FF78AC",
                height: "350px",
                maxwidth: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "40px",
              }}
            >
              <div style={{ height: "200px", width: "300px" }}>
                <h3 className="cute-text">
                  Step up your style game with shoes that do more than just
                  cover your feet!
                </h3>
              </div>
              <img
                src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=600"
                alt="Cute Product"
                style={{
                  height: "250px",
                  borderRadius: "20px",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=600"
                alt="Cute Product"
                style={{
                  height: "250px",
                  borderRadius: "20px",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1560769629-975ec94e6a86?q=80&w=600"
                alt="Cute Product"
                style={{
                  height: "250px",
                  borderRadius: "20px",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                }}
              />
            </div>
          </div>

          {/* Second Slide */}
          <div className="carousel-item">
            <div
              style={{
                backgroundColor: "#FF78AC",
                height: "350px",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "40px",
              }}
            >
              <div style={{ height: "200px", width: "300px" }}>
                <h3 className="cute-text">
                  Step up your style game with shoes that do more than just
                  cover your feet!
                </h3>
              </div>
              <img
                src="https://images.unsplash.com/photo-1727990864588-757416bf8062?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Cute Item"
                style={{
                  height: "230px",
                  borderRadius: "20px",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                  width: "200px",
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1727990864588-757416bf8062?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Cute Item"
                style={{
                  height: "230px",
                  borderRadius: "20px",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                  width: "200px",
                }}
              />
              <img
                src="https://images.unsplash.com/photo-1727990864588-757416bf8062?q=80&w=987&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Cute Item"
                style={{
                  height: "230px",
                  borderRadius: "20px",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                  width: "200px",
                }}
              />
            </div>
          </div>

          {/* Third Slide */}
          <div className="carousel-item">
            <div
              style={{
                backgroundColor: "#FF78AC",
                height: "350px",
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "40px",
              }}
            >
              <div style={{ height: "200px", width: "300px" }}>
                <h3 className="cute-text">
                  Step up your style game with shoes that do more than just
                  cover your feet!
                </h3>
              </div>
              <img
                src="./image/img7.jpg"
                alt="Cute Decor"
                style={{
                  height: "230px",
                  borderRadius: "20px",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                  width: "200px",
                }}
              />
              <img
                src="./image/img7.jpg"
                alt="Cute Decor"
                style={{
                  height: "230px",
                  borderRadius: "20px",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                  width: "200px",
                }}
              />
              <img
                src="./image/img7.jpg"
                alt="Cute Decor"
                style={{
                  height: "230px",
                  borderRadius: "20px",
                  boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
                  width: "200px",
                }}
              />
            </div>
          </div>
        </div>

        {/* Controls */}
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="prev"
        >
          <span
            className="carousel-control-prev-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#carouselExampleCaptions"
          data-bs-slide="next"
        >
          <span
            className="carousel-control-next-icon"
            aria-hidden="true"
          ></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>
    </>
  );
}
