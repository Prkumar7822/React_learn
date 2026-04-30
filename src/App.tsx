// import Auth from './Auth';

// function App() {
//   return (
//     <div style={{ width: '100vw', minHeight: '100vh', margin: 0, padding: 0 }}>
//       <Auth />
//     </div>
//   );
// }

// export default App;
import { useMemo, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [number, setNumber] = useState(5);

  const squared = useMemo(() => {
    console.log("Calculating...");
    return number * number;
  }, [number]);

  return (
    <div>
      <p>Square: {squared}</p>

      <button onClick={() => setCount(count + 1)}>
        Re-render ({count})
      </button>

      <button onClick={() => setNumber(number + 1)}>
        Change Number
      </button>
    </div>
  );
}

export default App;