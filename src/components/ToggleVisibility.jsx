import { useState } from "react";

export default function ToggleVisibility() {
  const [visible, setVisible] = useState(false);
  return (
    <div className="card">
      <h3>3. Toggle Visibility</h3>
      <button onClick={() => setVisible(!visible)}>{visible ? "Hide" : "Show"}</button>
      {visible && <p>Hello! I am visible now.</p>}
    </div>
  );
}
