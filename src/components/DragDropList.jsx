import { useState } from "react";

const INITIAL_LIST = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];

export default function DragDropList() {
  const [items, setItems] = useState(INITIAL_LIST);
  const [draggingIdx, setDraggingIdx] = useState(null);

  const handleDragStart = i => setDraggingIdx(i);
  const handleDragEnd = () => setDraggingIdx(null);
  const handleDragOver = (e, i) => {
    e.preventDefault();
    if (draggingIdx === null || draggingIdx === i) return;
    const next = [...items];
    const [removed] = next.splice(draggingIdx, 1);
    next.splice(i, 0, removed);
    setItems(next);
    setDraggingIdx(i);
  };

  return (
    <div className="card">
      <h3>7. Drag and Drop List</h3>
      <ul>
        {items.map((item, i) => (
          <li
            key={item}
            draggable
            onDragStart={() => handleDragStart(i)}
            onDragEnd={handleDragEnd}
            onDragOver={e => handleDragOver(e, i)}
            style={{
              cursor: "grab",
              padding: "4px 8px",
              background: draggingIdx === i ? "#ddd" : "#f9f9f9",
              marginBottom: 4,
              border: "1px solid #ccc",
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
