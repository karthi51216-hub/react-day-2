

import reactImg from "../assets/react.png";

function ShowImage() {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>React Image</h2>
      <img src={reactImg} alt="React Logo" width="200" />
    </div>
  );
}

export default ShowImage;
