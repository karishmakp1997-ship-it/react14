import React, { useState } from "react";

const Task3_Textarea = () => {
  const [text, setText] = useState("");

  return (
    <div className="task">
      <h3>Task 3: Controlled Textarea</h3>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write something..."
        rows={4}
        cols={50}
      />
      <p>Output: {text}</p>
    </div>
  );
};

export default Task3_Textarea;
