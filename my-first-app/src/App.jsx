import { useState } from "react";
import "./App.css";

const initialStudents = [
  { id: 1, name: "Alice", score: 85 },
  { id: 2, name: "Bob", score: 92 },
  { id: 3, name: "Charlie", score: 78 }
];

const classifyScore = (score) => {
  if (score >= 90) return "Excellent";
  if (score >= 80) return "Good";
  return "Needs Improvement";
};

const Student = ({ id, name, score, onLogName, onRemove }) => {
  const classification = classifyScore(score);
  
  // Get custom class based on classification
  const getCardClass = () => {
    if (score >= 90) return "student-card excellent-card";
    if (score >= 80) return "student-card good-card";
    return "student-card needs-improvement-card";
  };
  
  return (
    <div className={getCardClass()}>
      <h3 className="student-name">{name}</h3>
      <p className="student-info">
        <strong>Score:</strong> {score}
      </p>
      <p className="student-info">
        <strong>Classification:</strong> {classification}
      </p>
      {score >= 90 && (
        <span className="excellent-badge">
          🌟 Excellent!
        </span>
      )}
      <div className="card-actions">
        <button onClick={() => onLogName(name)} className="log-button">
          📝 Log Name
        </button>
        <button onClick={() => onRemove(id)} className="remove-button">
          🗑️ Remove
        </button>
      </div>
    </div>
  );
};

const App = () => {
  const [students, setStudents] = useState(initialStudents);
  const [newName, setNewName] = useState("");
  const [newScore, setNewScore] = useState("");
  const [search, setSearch] = useState("");
  const [showPassingOnly, setShowPassingOnly] = useState(false);
  const [activeModule, setActiveModule] = useState("dashboard");

  const handleAddStudent = () => {
    // Prevent empty name or empty score
    if (!newName.trim() || !newScore) {
      alert("Please enter both name and score!");
      return;
    }

    // Convert score to a number
    const convertedScore = Number(newScore);

    // Validate score range
    if (convertedScore < 0 || convertedScore > 100 || isNaN(convertedScore)) {
      alert("Please enter a valid score between 0 and 100!");
      return;
    }

    // Create a new student object with unique id
    const newStudent = {
      id: students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1,
      name: newName.trim(),
      score: convertedScore
    };

    // Append it to the students state
    setStudents([...students, newStudent]);

    // Clear the input fields
    setNewName("");
    setNewScore("");
  };

  // Handler to log student name
  const handleLogName = (name) => {
    console.log(name);
  };

  // Handler to remove student (immutable update)
  const handleRemoveStudent = (id) => {
    setStudents(prev => prev.filter(s => s.id !== id));
  };

  // Calculate filtered students based on search and passing filter
  const filteredStudents = students.filter(student => {
    // Filter by search text (case-insensitive)
    const matchesSearch = student.name.toLowerCase().includes(search.toLowerCase());
    
    // Filter by passing status (score >= 80)
    const isPassing = student.score >= 80;
    const matchesPassingFilter = showPassingOnly ? isPassing : true;
    
    return matchesSearch && matchesPassingFilter;
  });

  return (
    <div className="page-wrapper">
      <header className="header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="site-title">🎓 Student Portal</h1>
          </div>
          <div className="header-right">
            <span className="user-info">Welcome, Admin</span>
            <div className="user-avatar">👤</div>
          </div>
        </div>
      </header>

      <div className="layout-container">
        {/* Sidebar */}
        <aside className="sidebar">
          <div className="sidebar-header">
            <h3>Navigation</h3>
          </div>
          <nav className="sidebar-nav">
            <div className="nav-section">
              <button 
                className={`nav-item ${activeModule === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveModule('dashboard')}
              >
                <span className="nav-icon">📊</span>
                <span className="nav-text">Dashboard</span>
              </button>
              <button 
                className={`nav-item ${activeModule === 'students' ? 'active' : ''}`}
                onClick={() => setActiveModule('students')}
              >
                <span className="nav-icon">👥</span>
                <span className="nav-text">All Students</span>
              </button>
              <button
                className={`nav-item ${activeModule === 'manage' ? 'active' : ''}`}
                onClick={() => setActiveModule('manage')}
              >
                <span className="nav-icon">📋</span>
                <span className="nav-text">Manage Students</span>
              </button>
              <button 
                className={`nav-item ${activeModule === 'analytics' ? 'active' : ''}`}
                onClick={() => setActiveModule('analytics')}
              >
                <span className="nav-icon">📈</span>
                <span className="nav-text">Analytics</span>
              </button>
              <button 
                className={`nav-item ${activeModule === 'grades' ? 'active' : ''}`}
                onClick={() => setActiveModule('grades')}
              >
                <span className="nav-icon">📝</span>
                <span className="nav-text">Grade Reports</span>
              </button>
              <button
                className={`nav-item ${activeModule === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveModule('profile')}
              >
                <span className="nav-icon">👤</span>
                <span className="nav-text">My Profile</span>
              </button>
              <button 
                className={`nav-item ${activeModule === 'settings' ? 'active' : ''}`}
                onClick={() => setActiveModule('settings')}
              >
                <span className="nav-icon">⚙️</span>
                <span className="nav-text">Settings</span>
              </button>
            </div>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="app-container">
            {/* Dashboard Module */}
            {activeModule === 'dashboard' && (
              <>
                <div className="stats-container">
                  <div className="stat-card">
                    <div className="stat-icon">👥</div>
                    <div className="stat-info">
                      <p className="stat-label">Total Students</p>
                      <p className="stat-value">{students.length}</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-info">
                      <p className="stat-label">Average Score</p>
                      <p className="stat-value">
                        {students.length > 0
                          ? (students.reduce((sum, s) => sum + s.score, 0) / students.length).toFixed(1)
                          : 0}
                      </p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">⭐</div>
                    <div className="stat-info">
                      <p className="stat-label">Excellent Students</p>
                      <p className="stat-value">
                        {students.filter(s => s.score >= 90).length}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="dashboard-content">
                  <div className="welcome-card">
                    <h2>Welcome to Student Portal</h2>
                    <p>Use the sidebar or the shortcuts to navigate between different modules. Here's a quick overview of your class performance.</p>
                    <div className="welcome-features">
                      <div className="feature-item">
                        <span className="feature-icon">📊</span>
                        <span>Track student performance</span>
                      </div>
                      <div className="feature-item">
                        <span className="feature-icon">📈</span>
                        <span>View detailed analytics</span>
                      </div>
                      <div className="feature-item">
                        <span className="feature-icon">📝</span>
                        <span>Generate grade reports</span>
                      </div>
                    </div>
                  </div>
                  <div className="shortcuts-panel">
                    <h3 className="shortcuts-title">Quick Access</h3>
                    <div className="shortcuts-grid">
                      <button className="shortcut-card" onClick={() => setActiveModule('students')}>
                        <span className="shortcut-icon">👥</span>
                        <span className="shortcut-label">All Students</span>
                      </button>
                      <button className="shortcut-card" onClick={() => setActiveModule('manage')}>
                        <span className="shortcut-icon">📋</span>
                        <span className="shortcut-label">Manage Students</span>
                      </button>
                      <button className="shortcut-card" onClick={() => setActiveModule('analytics')}>
                        <span className="shortcut-icon">📈</span>
                        <span className="shortcut-label">Analytics</span>
                      </button>
                      <button className="shortcut-card" onClick={() => setActiveModule('grades')}>
                        <span className="shortcut-icon">📝</span>
                        <span className="shortcut-label">Grade Reports</span>
                      </button>
                      <button className="shortcut-card" onClick={() => setActiveModule('profile')}>
                        <span className="shortcut-icon">👤</span>
                        <span className="shortcut-label">My Profile</span>
                      </button>
                      <button className="shortcut-card" onClick={() => setActiveModule('settings')}>
                        <span className="shortcut-icon">⚙️</span>
                        <span className="shortcut-label">Settings</span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}

            {/* All Students Module */}
            {activeModule === 'students' && (
              <div className="student-section">
                <h2 className="section-title">👥 All Students</h2>

                <div className="filter-controls">
                  <div className="search-container">
                    <input
                      type="text"
                      placeholder="🔍 Search by name..."
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="search-input"
                    />
                  </div>
                  <div className="checkbox-container">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={showPassingOnly}
                        onChange={(e) => setShowPassingOnly(e.target.checked)}
                        className="checkbox-input"
                      />
                      <span>Show passing students only (score ≥ 80)</span>
                    </label>
                  </div>
                </div>

                <div className="results-info">
                  Showing {filteredStudents.length} of {students.length} students
                </div>

                <div className="student-list">
                  {filteredStudents.length === 0 ? (
                    <div className="no-results">
                      <p>No students found matching your criteria.</p>
                    </div>
                  ) : (
                    filteredStudents.map(student => (
                      <Student
                        key={student.id}
                        id={student.id}
                        name={student.name}
                        score={student.score}
                        onLogName={handleLogName}
                        onRemove={handleRemoveStudent}
                      />
                    ))
                  )}
                </div>
              </div>
            )}

            {/* Manage Students Module */}
            {activeModule === 'manage' && (
              <div className="manage-students-section">
                <div className="add-student-card">
                  <h2 className="form-title">➕ Add New Student</h2>
                  <div className="form-group">
                    <input
                      type="text"
                      placeholder="Enter student name"
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      className="form-input"
                    />
                    <input
                      type="number"
                      placeholder="Enter score (0-100)"
                      value={newScore}
                      onChange={(e) => setNewScore(e.target.value)}
                      min="0"
                      max="100"
                      className="form-input"
                    />
                    <button onClick={handleAddStudent} className="add-button">
                      Add Student
                    </button>
                  </div>
                </div>

                <div className="remove-student-card">
                  <h2 className="form-title">🗑️ Remove Student</h2>
                  <p className="remove-description">Click on a student below to remove them from the list.</p>
                  {students.length === 0 ? (
                    <div className="no-students">
                      <p>No students to remove.</p>
                    </div>
                  ) : (
                    <div className="remove-student-list">
                      {students.map(student => (
                        <div key={student.id} className="remove-student-item">
                          <div className="remove-student-info">
                            <span className="remove-student-name">{student.name}</span>
                            <span className="remove-student-score">Score: {student.score}</span>
                            <span className={`remove-student-status ${student.score >= 80 ? 'passing' : 'failing'}`}>
                              {classifyScore(student.score)}
                            </span>
                          </div>
                          <button
                            onClick={() => handleRemoveStudent(student.id)}
                            className="remove-btn"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Analytics Module */}
            {activeModule === 'analytics' && (
              <div className="module-card">
                <h2>📈 Analytics</h2>
                <p>Performance metrics and insights for your class.</p>
                <div className="stats-grid">
                  <div className="analytics-item">
                    <h3>Highest Score</h3>
                    <p className="big-number">
                      {students.length > 0 ? Math.max(...students.map(s => s.score)) : 0}
                    </p>
                  </div>
                  <div className="analytics-item">
                    <h3>Lowest Score</h3>
                    <p className="big-number">
                      {students.length > 0 ? Math.min(...students.map(s => s.score)) : 0}
                    </p>
                  </div>
                  <div className="analytics-item">
                    <h3>Passing Rate</h3>
                    <p className="big-number">
                      {students.length > 0
                        ? Math.round((students.filter(s => s.score >= 80).length / students.length) * 100)
                        : 0}%
                    </p>
                  </div>
                  <div className="analytics-item">
                    <h3>Needs Improvement</h3>
                    <p className="big-number">
                      {students.filter(s => s.score < 80).length}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Grade Reports Module */}
            {activeModule === 'grades' && (
              <div className="module-card">
                <h2>📝 Grade Reports</h2>
                <p>Detailed grade breakdown for all students.</p>
                <div className="grade-table">
                  <table>
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Score</th>
                        <th>Classification</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {students.map(student => (
                        <tr key={student.id}>
                          <td>{student.name}</td>
                          <td>{student.score}</td>
                          <td>{classifyScore(student.score)}</td>
                          <td className={student.score >= 80 ? 'status-pass' : 'status-fail'}>
                            {student.score >= 80 ? 'PASS' : 'FAIL'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Profile Module */}
            {activeModule === 'profile' && (
              <div className="module-card">
                <h2>👤 My Profile</h2>
                <div className="profile-info">
                  <div className="profile-avatar">👤</div>
                  <h3>Admin User</h3>
                  <p>admin@studentportal.com</p>
                  <p>Member since: January 2024</p>
                  <span className="role-badge">Administrator</span>
                </div>
              </div>
            )}

            {/* Settings Module */}
            {activeModule === 'settings' && (
              <div className="module-card">
                <h2>⚙️ Settings</h2>
                <p>Configure your application preferences.</p>
                <div className="settings-section">
                  <h3>General Settings</h3>
                  <div className="setting-item">
                    <label>Display Name</label>
                    <input type="text" defaultValue="Admin" className="setting-input" />
                  </div>
                  <div className="setting-item">
                    <label>Email Notifications</label>
                    <input type="checkbox" defaultChecked className="checkbox-input" />
                  </div>
                  <button className="save-button">Save Changes</button>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default App;