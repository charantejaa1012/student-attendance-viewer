import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState(null);
  const [showLow, setShowLow] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch API
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();

        const updated = data.map((user) => ({
          id: user.id,
          name: user.name,
          attendance: Math.floor(Math.random() * 101),
        }));

        setStudents(updated);
      } catch (error) {
        console.log("Error fetching data");
      }
      setLoading(false);
    };

    fetchStudents();
  }, []);

  // Filtering
  const filteredStudents = students.filter((s) => {
    if (showLow && s.attendance >= 75) return false;

    if (filter === "present") return s.attendance >= 75;
    if (filter === "absent") return s.attendance < 75;

    return true;
  });

  return (
    <div className="container">
      <h1>🎓 Student Attendance Viewer</h1>

      {/* Filters */}
      <div className="buttons">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("present")}>Present</button>
        <button onClick={() => setFilter("absent")}>Absent</button>
      </div>

      {/* Toggle */}
      <button onClick={() => setShowLow(!showLow)}>
        {showLow ? "Show All" : "Show <75%"}
      </button>

      {/* Loading */}
      {loading ? (
        <p>Loading students...</p>
      ) : (
        <>
          {filteredStudents.length === 0 ? (
            <p>No students found</p>
          ) : (
            <ul>
              {filteredStudents.map((s) => (
                <li
                  key={s.id}
                  onClick={() => setSelected(s.id)}
                  className={`card 
                    ${s.attendance >= 75 ? "green" : "red"} 
                    ${selected === s.id ? "selected" : ""}`}
                >
                  <span>{s.name}</span>
                  <span>{s.attendance}%</span>
                  <span>
                    {s.attendance >= 75 ? "Present" : "Absent"}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

export default App;