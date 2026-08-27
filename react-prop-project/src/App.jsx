import React, { useState } from "react";
import Counter from "./Counter";

export default function App() {

  const [count, setCount] = useState(0);
  const [name, setName] = useState("Syed Akeeb");

  return (
    <div>

      <h1>Welcome to {name}</h1>

      <button onClick={() => setName("Akhil")}>
        Change Name
      </button>

      <button onClick={() => setCount(count + 1)}>
        Change Count
      </button>

      <Counter count={count} />

    </div>
  );
}