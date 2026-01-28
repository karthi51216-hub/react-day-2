
function FruitsList() {
  const fruits = ["Apple", "Banana", "Orange", "Mango", "Grapes"];

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Fruits List</h2>

      <ul>
        {fruits.map((fruit, index) => (
          <li key={index}>{fruit}</li>
        ))}
      </ul>
    </div>
  );
}

export default FruitsList;
