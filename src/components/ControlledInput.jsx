import { useState } from "react";

export default function ControlledInput() {
  const [text, setText] = useState("");
  return (
    <div className="card">
      <h3>2. Controlled Input</h3>
      <input value={text} onChange={e => setText(e.target.value)} placeholder="Type something..." />
      <p>You typed: {text}</p>
    </div>
  );
}
