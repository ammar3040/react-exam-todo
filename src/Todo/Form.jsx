import React, { useState, useEffect } from "react";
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

const Form = ({ fetchTasks, Etask }) => {
  const [form, setForm] = useState({
    task: "", 
    username: "", 
    date: "", 
    status: false, 
    task_type: "office"
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (Etask) setForm(Etask);
  }, [Etask]);

  const validate = () => {
    const err = {};
    if (form.task.length < 3) err.task = "Min 3 characters required";
    if (!form.username.trim()) err.username = "Username required";
    if (!/^\d+$/.test(form.date)) err.date = "Date must be number only";
    return err;
  };

  const handlechg = e => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
    
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = {...prev};
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const err = validate();
    if (Object.keys(err).length) return setErrors(err);
    
    try {
      if (form.id) {
        await axios.put(`http://localhost:4000/Todo/${form.id}`, form);
      } else {
        await axios.post("http://localhost:4000/Todo", form);
      }
      setForm({ task: "", username: "", date: "", status: false, task_type: "office" });
      setErrors({});
      fetchTasks();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  const formStyle = {
    backgroundColor: theme.surface,
    padding: "1.5rem",
    borderRadius: "8px",
    boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)"
  };

  const inputStyle = {
    width: "100%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "4px",
    border: `1px solid ${theme.primary}`,
    backgroundColor: theme.background,
    color: theme.textLight,
    fontSize: "14px"
  };

  const textareaStyle = {
    ...inputStyle,
    minHeight: "80px",
    resize: "vertical"
  };

  const labelStyle = {
    display: "block",
    margin: "10px 0 5px",
    color: theme.secondary,
    fontWeight: "bold"
  };

  const checkboxStyle = {
    marginLeft: "10px",
    accentColor: theme.secondary
  };

  const selectStyle = {
    ...inputStyle,
    cursor: "pointer"
  };

  const buttonStyle = {
    backgroundColor: theme.secondary,
    color: theme.primary,
    border: "none",
    padding: "10px 20px",
    borderRadius: "4px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "14px",
    marginTop: "15px",
    transition: "all 0.3s ease",
    ":hover": {
      backgroundColor: theme.accent,
      transform: "translateY(-2px)"
    }
  };

  const errorStyle = {
    color: theme.error,
    fontSize: "12px",
    marginTop: "-5px",
    marginBottom: "10px"
  };

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <div>
        <label style={labelStyle}>Task Description</label>
        <textarea 
          name="task" 
          value={form.task} 
          onChange={handlechg} 
          placeholder="Enter task description..."
          style={textareaStyle}
        />
        {errors.task && <div style={errorStyle}>{errors.task}</div>}
      </div>

      <div>
        <label style={labelStyle}>Username</label>
        <input 
          name="username" 
          value={form.username} 
          onChange={handlechg} 
          placeholder="Enter username"
          style={inputStyle}
        />
        {errors.username && <div style={errorStyle}>{errors.username}</div>}
      </div>

      <div>
        <label style={labelStyle}>Date</label>
        <input 
          name="date" 
          value={form.date} 
          onChange={handlechg} 
          placeholder="Enter date (numbers only)"
          style={inputStyle}
        />
        {errors.date && <div style={errorStyle}>{errors.date}</div>}
      </div>

      <label style={{ ...labelStyle, display: "flex", alignItems: "center" }}>
        Completed:
        <input 
          type="checkbox" 
          name="status" 
          checked={form.status} 
          onChange={handlechg}
          style={checkboxStyle}
        />
      </label>

      <label style={labelStyle}>Task Type</label>
      <select 
        name="task_type" 
        value={form.task_type} 
        onChange={handlechg}
        style={selectStyle}
      >
        <option value="office">Office</option>
        <option value="personal">Personal</option>
        <option value="family">Family</option>
        <option value="friends">Friends</option>
        <option value="other">Other</option>
      </select>

      <button 
        type="submit"
        style={buttonStyle}
      >
        {form.id ? "Update Task" : "Add Task"}
      </button>
    </form>
  );
};

export default Form;