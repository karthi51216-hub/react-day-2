
function ListItems() {
  const items = ["HTML", "CSS", "JavaScript", "React"];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Skills List</h2>

      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default ListItems;
