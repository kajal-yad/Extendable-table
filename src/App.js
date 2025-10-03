import React, { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [data, setData] = useState([]);
  const [expandedRows, setExpandedRows] = useState(new Set());
  const [selectedRows, setSelectedRows] = useState(new Set());

  // Load JSON data
  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((json) => setData(json.rows))
      .catch((err) => console.error(err));
  }, []);

  // Toggle expand/collapse
  const toggleExpand = (id) => {
    const newSet = new Set(expandedRows);
    newSet.has(id) ? newSet.delete(id) : newSet.add(id);
    setExpandedRows(newSet);
  };

  // Toggle select/deselect
  const toggleSelect = (id) => {
    const newSet = new Set(selectedRows);
    newSet.has(id) ? newSet.delete(id) : newSet.add(id);
    setSelectedRows(newSet);
  };

  // Recursive function to render rows
  const renderRow = (row, level = 0) => (
    <React.Fragment key={row.id}>
      <tr
        onClick={() => toggleSelect(row.id)}
        style={{ backgroundColor: selectedRows.has(row.id) ? "#cde8ff" : "white", cursor: "pointer" }}
      >
        <td style={{ paddingLeft: `${level * 20}px` }}>
          {row.children.length > 0 && (
            <span onClick={(e) => { e.stopPropagation(); toggleExpand(row.id); }}>
              {expandedRows.has(row.id) ? "▼" : "▶"}{" "}
            </span>
          )}
          {row.text1}
        </td>
        <td>{row.text2}</td>
      </tr>

      {expandedRows.has(row.id) &&
        row.children.map((child) => renderRow(child, level + 1))}
    </React.Fragment>
  );

  return (
    <div className="App">
      <h2 style={{ textAlign: "center" }}>Expandable Table</h2>
      <table border="1" cellPadding="5" style={{ width: "80%", margin: "auto", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th>Text 1</th>
            <th>Text 2</th>
          </tr>
        </thead>
        <tbody>{data.map((row) => renderRow(row))}</tbody>
      </table>
    </div>
  );
}

export default App;
