

function Greeting(props) {
  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h2>Hello, {props.name} 👋</h2>
    </div>
  );
}

export default Greeting;
