
function ListWithIndex() {
  const fruits = ["Apple", "Banana", "Orange", "Mango"];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Fruits List</h2>

      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>
            {index + 1}. {fruit}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListWithIndex;
