import React from "react";

interface ChildProps {
  onIncrement: () => void;
}

const Child = React.memo(({ onIncrement }: ChildProps) => {
  console.log("Child component render");

  return (
    <div>
      <button onClick={onIncrement}>Increment from Child</button>
    </div>
  );
});

export default Child;
