
function TopBar() {
  return (
    <div style={styles.topbar}>
      <h2 style={styles.title}>My Website</h2>
      <div>
        <button style={styles.btn}>Home</button>
        <button style={styles.btn}>About</button>
        <button style={styles.btn}>Contact</button>
      </div>
    </div>
  );
}

const styles = {
  topbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 20px",
    backgroundColor: "#4f46e5",
    color: "white"
  },
  title: {
    margin: 0
  },
  btn: {
    marginLeft: "10px",
    padding: "6px 12px",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  }
};

export default TopBar;
