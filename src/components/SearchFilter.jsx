import { useState } from "react";

const ITEMS = ["Apple", "Banana", "Cherry", "Date", "Elderberry", "Fig", "Grape"];

export default function SearchFilter() {
  const [query, setQuery] = useState("");
  const filtered = ITEMS.filter(i => i.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="card">
      <h3>6. Search Filter</h3>
      <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..." />
      <ul>{filtered.map(i => <li key={i}>{i}</li>)}</ul>
    </div>
  );
}
