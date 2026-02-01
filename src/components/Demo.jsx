import { useEffect, useState } from "react";

function Demo() {
  const [count, setCount] = useState(5);

  useEffect(() => {
    console.log("Mount");
  }, []);

  useEffect(() => {
    console.log("Update count:", count);
  }, [count]);

  return (
    <>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>+</button>
    </>
  );
}

export default Demo;
