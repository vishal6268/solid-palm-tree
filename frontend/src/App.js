import React, { useState, useEffect } from 'react';
import axios from 'axios';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable'; // Direct import for fix

function App() {
  const [goals, setGoals] = useState([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = () => {
    axios.get('http://localhost:5000/api/goals')
      .then(res => setGoals(res.data))
      .catch(err => console.log(err));
  };

  const addGoal = () => {
    if (!input) return;
    axios.post('http://localhost:5000/api/goals', { task: input })
      .then(() => {
        fetchGoals();
        setInput('');
      });
  };

  const deleteGoal = (id) => {
    setGoals(goals.filter(g => g._id !== id));
  };

  // Naya Feature: Goal ko Done mark karna
  const toggleComplete = (id) => {
    setGoals(goals.map(g => 
      g._id === id ? { ...g, completed: !g.completed } : g
    ));
  };

  // FIXED: DOWNLOAD PDF Logic
  const downloadReport = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(22);
    doc.setTextColor(212, 175, 55); // Gold
    doc.text("SOLID PALM TREE - EMPIRE REPORT", 20, 20);
    
    doc.setFontSize(12);
    doc.setTextColor(100);
    doc.text(`MASTER VISHAL EDITION | DATE: ${new Date().toLocaleDateString()}`, 20, 30);

    const tableRows = goals.map((g, index) => [
      index + 1, 
      g.task, 
      g.completed ? "COMPLETED" : "IN PROGRESS"
    ]);

    autoTable(doc, {
      startY: 40,
      head: [['#', 'Strategic Goal', 'Status']],
      body: tableRows,
      headStyles: { fillColor: [212, 175, 55], textColor: [0, 0, 0] },
      styles: { font: 'courier', fontSize: 10 },
    });

    doc.save("Master_Vishal_Empire_Report.pdf");
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.logo}>SOLID PALM TREE</h1>
        <div style={styles.badge}>MASTER VISHAL EDITION</div>
        <div style={styles.counter}>
          ACTIVE GOALS: <span style={styles.countNum}>{goals.length}</span>
        </div>
      </header>

      <div style={styles.card}>
        <div style={styles.palmIcon}>🌴</div>
        
        <div style={styles.inputGroup}>
          <input 
            style={styles.input}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Next solid move..."
          />
          <button onClick={addGoal} style={styles.button}>BUILD</button>
        </div>

        <div style={styles.list}>
          {goals.map(g => (
            <div key={g._id} style={{
              ...styles.listItem, 
              borderLeft: g.completed ? '4px solid #28a745' : '4px solid #D4AF37',
              opacity: g.completed ? 0.7 : 1
            }}>
              <div onClick={() => toggleComplete(g._id)} style={{cursor: 'pointer', flex: 1}}>
                <span style={{
                  ...styles.taskText, 
                  textDecoration: g.completed ? 'line-through' : 'none',
                  color: g.completed ? '#666' : '#e0e0e0'
                }}>{g.task}</span>
                <span style={{
                  ...styles.statusTag, 
                  color: g.completed ? '#28a745' : '#D4AF37',
                  borderColor: g.completed ? '#28a745' : '#D4AF37'
                }}>{g.completed ? 'DONE' : 'SOLID'}</span>
              </div>
              <button onClick={() => deleteGoal(g._id)} style={styles.deleteBtn}>✕</button>
            </div>
          ))}
        </div>

        {goals.length > 0 && (
          <button onClick={downloadReport} style={styles.downloadBtn}>
            DOWNLOAD EMPIRE REPORT (PDF)
          </button>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: { backgroundColor: '#050505', minHeight: '100vh', color: '#e0e0e0', fontFamily: "'Courier New', monospace", display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px' },
  header: { textAlign: 'center', marginBottom: '30px' },
  logo: { fontSize: '2.8rem', letterSpacing: '10px', color: '#D4AF37', textShadow: '0 0 15px rgba(212, 175, 55, 0.5)', margin: '0' },
  badge: { fontSize: '0.8rem', color: '#666', letterSpacing: '3px', marginTop: '5px' },
  counter: { marginTop: '15px', fontSize: '0.9rem', color: '#D4AF37', border: '1px solid #D4AF37', padding: '5px 15px', borderRadius: '20px' },
  countNum: { fontWeight: 'bold', fontSize: '1.2rem' },
  card: { background: '#0a0a0a', padding: '40px', borderRadius: '5px', border: '1px solid #D4AF37', width: '100%', maxWidth: '500px', boxShadow: '0 0 30px rgba(212, 175, 55, 0.1)', textAlign: 'center' },
  palmIcon: { fontSize: '60px', filter: 'drop-shadow(0 0 10px #D4AF37)', marginBottom: '20px' },
  inputGroup: { display: 'flex', gap: '10px', marginBottom: '30px' },
  input: { flex: 1, padding: '12px', backgroundColor: 'transparent', border: 'none', borderBottom: '2px solid #D4AF37', color: '#D4AF37', outline: 'none' },
  button: { padding: '12px 25px', backgroundColor: '#D4AF37', color: '#000', border: 'none', fontWeight: 'bold', cursor: 'pointer' },
  listItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '15px', backgroundColor: '#0f0f0f', marginBottom: '10px', border: '1px solid #1a1a1a', transition: '0.3s' },
  taskText: { fontSize: '1rem', marginRight: '10px' },
  statusTag: { fontSize: '0.6rem', border: '1px solid', padding: '1px 5px', marginLeft: '5px' },
  deleteBtn: { backgroundColor: 'transparent', color: '#ff4444', border: 'none', cursor: 'pointer', fontSize: '1.2rem' },
  downloadBtn: { marginTop: '20px', width: '100%', padding: '12px', backgroundColor: 'transparent', color: '#D4AF37', border: '1px solid #D4AF37', cursor: 'pointer', fontWeight: 'bold', letterSpacing: '1px' }
};

export default App;