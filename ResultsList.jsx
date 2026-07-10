import StudentCard from "./StudentCard";

function ResultsList({ matches }) {
  return (
    <div>
      <h2>Study Partners</h2>

      {matches.length === 0 ? (
        <div className="card">
          <p>No matches yet. Select a course and time slot.</p>
        </div>
      ) : (
        matches.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
          />
        ))
      )}
    </div>
  );
}

export default ResultsList;
