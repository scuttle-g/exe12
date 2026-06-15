import { useState } from "react";

const COLORS = ["red", "blue", "green", "yellow"];

export default function ColorSwitcher() {
  const [color, setColor] = useState("red");
  return (
    <div className="card">
      <h3>5. Color Switcher</h3>
      <select value={color} onChange={e => setColor(e.target.value)}>
        {COLORS.map(c => <option key={c}>{c}</option>)}
      </select>
      <div style={{ background: color, width: 100, height: 50, marginTop: 8, border: "1px solid #ccc" }} />
    </div>
  );
}
