import { useState, useCallback } from "react";
import Child from "./components/Child";

function App() {
  /**
   * count: state chính
   * text: state phụ (để test re-render)
   */
  const [count, setCount] = useState(0);
  const [text, setText] = useState("");

  /**
   * KHÔNG dùng useCallback
   * - Mỗi lần App render → function này được tạo lại
   * - Child nhận props mới → render lại
   */
  // const increment = () => {
  //   setCount(prev => prev + 1);
  // };

  /**
   * DÙNG useCallback
   * - Function chỉ được tạo lại khi dependency thay đổi
   * - setCount là stable → dependency []
   */
  const increment = useCallback(() => {
    setCount((prev) => prev + 1);
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>🔢 Count: {count}</h2>

      {/* Input để thay đổi state KHÔNG liên quan */}
      <input
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br />
      <br />

      {/* Truyền function xuống component con */}
      <Child onIncrement={increment} />
    </div>
  );
}

export default App;
