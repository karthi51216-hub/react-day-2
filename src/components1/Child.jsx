
function Child(props) {
  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h3>Username: {props.username}</h3>
      <p>Age: {props.age}</p>
    </div>
  );
}

export default Child;
