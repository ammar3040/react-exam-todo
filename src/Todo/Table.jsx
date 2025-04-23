import React, { useState } from "react";
import axios from "axios";

const theme = {
  primary: "#000000",      
  secondary: "#FFD700",     
  accent: "#FFA500",       
  textLight: "#FFFFFF",    
  textDark: "#333333",      
  background: "#1A1A1A",   
  surface: "#2A2A2A",   
  error: "#FF3333"         
};

const getColor = type => {
  const colors = { 
    office: theme.secondary, 
    personal: theme.accent, 
    family: "#4CAF50",    
    friends: "#00BCD4",    
    other: "#9E9E9E"       
  };
  return colors[type] || theme.surface;
};

const Table = ({ tasks, fetchTasks, setEditTask }) => {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("task");
  const Ppage = 5;

  const handleDelete = async id => {
    try {
      await axios.delete(`http://localhost:3000/tasks/${id}`);
      fetchTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const filtered = tasks
    .filter(t => t.task.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => a[sortBy].localeCompare(b[sortBy]));

  const total = Math.ceil(filtered.length / Ppage);
  const s = (page - 1) * Ppage;
  const paginated = filtered.slice(s, s + Ppage);

  const changePage = dir => {
    const next = page + dir;
    if (next >= 1 && next <= total) setPage(next);
  };

 
  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    height: "100%",
    backgroundColor: theme.background,
    color: theme.textLight,
    padding: "1rem",
    flex: "0.6"  
  };

  const searchStyle = {
    padding: "8px 12px",
    borderRadius: "4px",
    border: `1px solid ${theme.secondary}`,
    backgroundColor: theme.surface,
    color: theme.textLight,
    marginBottom: "1rem",
    width: "100%",
    boxSizing: "border-box"
  };

  const selectStyle = {
    padding: "6px",
    borderRadius: "4px",
    border: `1px solid ${theme.secondary}`,
    backgroundColor: theme.surface,
    color: theme.textLight,
    marginLeft: "8px"
  };

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    margin: "1rem 0",
    backgroundColor: theme.surface
  };

  const thStyle = {
    backgroundColor: theme.primary,
    color: theme.secondary,
    padding: "12px",
    textAlign: "left",
    borderBottom: `2px solid ${theme.secondary}`
  };

  const tdStyle = {
    padding: "10px",
    borderBottom: `1px solid ${theme.primary}`,
    color: theme.textLight
  };

  const buttonStyle = {
    padding: "6px 12px",
    borderRadius: "4px",
    border: "none",
    backgroundColor: theme.secondary,
    color: theme.primary,
    fontWeight: "bold",
    cursor: "pointer",
    marginRight: "5px",
    transition: "all 0.3s ease",
    ":hover": {
      backgroundColor: theme.accent
    }
  };

  const disabledButtonStyle = {
    ...buttonStyle,
    backgroundColor: theme.surface,
    color: theme.textDark,
    cursor: "not-allowed"
  };

  const paginationStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginTop: "1rem",
    color: theme.secondary
  };

  return (
    <div style={containerStyle}>
      <input
        placeholder="Search Task"
        value={search}
        onChange={e => { setSearch(e.target.value); setPage(1); }}
        style={searchStyle}
      />

      <div style={{ marginBottom: "1rem" }}>
        Sort by:
        <select 
          value={sortBy} 
          onChange={e => setSortBy(e.target.value)} 
          style={selectStyle}
        >
          <option value="task">Task</option>
          <option value="date">Date</option>
          <option value="username">User</option>
        </select>
      </div>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={thStyle}>Task</th>
            <th style={thStyle}>User</th>
            <th style={thStyle}>Date</th>
            <th style={thStyle}>Status</th>
            <th style={thStyle}>Type</th>
            <th style={thStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map(task => (
            <tr
              key={task.id}
              style={{
                backgroundColor: task.status ? theme.surface : getColor(task.task_type)
              }}
            >
              <td style={tdStyle}>{task.task}</td>
              <td style={tdStyle}>{task.username}</td>
              <td style={tdStyle}>{task.date}</td>
              <td style={tdStyle}>
                <input 
                  type="checkbox" 
                  checked={task.status} 
                  readOnly 
                  style={{ cursor: "pointer" }}
                />
              </td>
              <td style={tdStyle}>{task.task_type}</td>
              <td style={tdStyle}>
                <button 
                  onClick={() => setEditTask(task)} 
                  style={buttonStyle}
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(task.id)} 
                  style={{ 
                    ...buttonStyle, 
                    backgroundColor: theme.error, 
                    color: theme.textLight 
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={paginationStyle}>
        <button 
          onClick={() => changePage(-1)} 
          disabled={page === 1} 
          style={page === 1 ? disabledButtonStyle : buttonStyle}
        >
          Prev
        </button>
        <span style={{ margin: "0 1rem" }}>
          Page {page} of {total}
        </span>
        <button 
          onClick={() => changePage(1)} 
          disabled={page === total} 
          style={page === total ? disabledButtonStyle : buttonStyle}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Table;