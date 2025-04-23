import React, { useState, useEffect } from "react";
import axios from "axios";
import Header from "./Todo/Header";
import Form from "./Todo/Form";
import Table from "./Todo/Table";

const theme = {
  background: "#1A1A1A",    
  surface: "#2A2A2A",      
  primary: "#000000",     
  secondary: "#FFD700",    
  textLight: "#FFFFFF"     
};

const App = () => {
  const [taskss, settaskss] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [Etask, setEtask] = useState(null);
  const [loadingg, setloadingg] = useState(false);
  const [errr, seterrr] = useState(null);

  const fetchTasks = async () => {
    try {
      setloadingg(true);
      seterrr(null);
      const res = await axios.get("http://localhost:4000/Todo");
      settaskss(res.data);
      setFilteredTasks(res.data);
    } catch (err) {
      seterrr("Failed to fetch tasks. Please try again.");
      console.error("error fetching taskk:", err);
    } finally {
      setloadingg(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column',
      minHeight: '100vh',
      backgroundColor: theme.background,
      color: theme.textLight
    }}>
      <Header />

      {errr && (
        <div style={{
          padding: '0.5rem',
          backgroundColor: '#FF3333',
          color: 'white',
          textAlign: 'center'
        }}>
          {errr}
        </div>
      )}

      {loadingg ? (
        <div style={{
          padding: '2rem',
          textAlign: 'center',
          color: theme.secondary
        }}>
          Loading taskk...
        </div>
      ) : (
        <div style={{ 
          display: 'flex', 
          flex: 1,
          padding: '1rem',
          gap: '1rem'
        }}>
          <div style={{ 
            flex: 0.4,
            backgroundColor: theme.surface,
            padding: '1rem',
            borderRadius: '8px'
          }}>
            <Form 
              fetchTasks={fetchTasks} 
              Etask={Etask} 
              setEtask={setEtask} 
            />
          </div>
          <div style={{ 
            flex: 0.6,
            backgroundColor: theme.surface,
            padding: '1rem',
            borderRadius: '8px'
          }}>
            <Table 
              tasks={filteredTasks} 
              setEtask={setEtask} 
              fetchTasks={fetchTasks} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
