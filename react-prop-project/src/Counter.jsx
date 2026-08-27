import React from "react";

const Counter = React.memo(function Counter({ count }) {

  console.log("Counter rendered");

  return (
    <h1>The Count value is {count}</h1>
  );
});

export default Counter;