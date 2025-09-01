import { useState } from "react";

export default function ClickCounter() {
  // state to keep track of the count
  const [count, setCount] = useState(0);

  // function to handle button click
  const handleClick = () => {
    setCount(count + 1);
  };

  return (
    <div style={styles.card}>
      <h1 style={styles.title}>Click Counter</h1>

      <p style={styles.value}>You clicked {count} times</p>

      <button onClick={handleClick} style={styles.button}>
        Click Me
      </button>
    </div>
  );
}

// inline styles
const styles = {
  card: {
    padding: 24,
    borderRadius: 16,
    boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
    background: "white",
    display: "grid",
    gap: 16,
    justifyItems: "center",
    textAlign: "center",
    width: 1200
  },
  title: { margin: 0, fontSize: 24 },
  value: { fontSize: 20, fontWeight: 500 },
  button: {
    padding: "10px 16px",
    borderRadius: 8,
    border: "none",
    background: "#4f46e5",
    color: "white",
    fontSize: 16,
    cursor: "pointer",
  },
};

