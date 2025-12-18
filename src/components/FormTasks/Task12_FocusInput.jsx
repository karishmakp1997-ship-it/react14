import React, { useEffect, useRef } from "react";

const Task12_FocusInput = () => {
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="task">
      <h3>Task 12: Focus Input on Mount</h3>
      <input ref={inputRef} placeholder="Focused input" />
    </div>
  );
};

export default Task12_FocusInput;
