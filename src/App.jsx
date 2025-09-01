import ClickCounter from "./ClickCounter";

export default function App() {
  return (
    <main style={pageStyles}>
      <ClickCounter />
    </main>
  );
}

const pageStyles = {
  minHeight: "100vh",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  background: "#f9fafb",
  fontFamily: "system-ui, sans-serif",
};



