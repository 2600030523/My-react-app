function App() {
  const isStudent = true;
 
  return (
    <div>
      <h2>Student Portal</h2>
      {isStudent && <p>Welcome, Student!</p>}
    </div>
  );
}
 
export default App;
