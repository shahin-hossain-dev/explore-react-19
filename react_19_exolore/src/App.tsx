import { useState } from "react";
import "./App.css";
import ExploreUseMemo from "./components/ExploreUseMemo";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>React App</h2>
      <ExploreUseMemo />
    </>
  );
}

export default App;
