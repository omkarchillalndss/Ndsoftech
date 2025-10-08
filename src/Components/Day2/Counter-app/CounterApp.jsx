import React, { useState } from "react";

function Counter({ initialCount }) {
  const [count, setCount] = useState(initialCount);

  return (
    <div>
      <p>Count : {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment Button</button>
      <button onClick={() => setCount(count - 1)}>Decrement Button</button>
    </div>
  );
}

export default Counter;
