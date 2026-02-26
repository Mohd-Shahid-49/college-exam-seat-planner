import { useState } from "react";
import "./App.css";

function App() {
  const [classrooms, setClassrooms] = useState([]);
  const [roomId, setRoomId] = useState("");
  const [capacity, setCapacity] = useState("");
  const [floorNo, setFloorNo] = useState("");
  const [nearWashroom, setNearWashroom] = useState(false);
  const [totalStudents, setTotalStudents] = useState("");
  const [allocationResult, setAllocationResult] = useState(null);

// Add Classroom (Improved Validation)
const addClassroom = () => {
  if (!roomId || !capacity || !floorNo) {
    alert("Please fill all fields");
    return;
  }

  if (Number(capacity) <= 0 || Number(floorNo) < 0) {
    alert("Capacity must be > 0 and Floor cannot be negative");
    return;
  }

  // Prevent duplicate Room ID
  const duplicate = classrooms.find(
    (room) => room.roomId.toLowerCase() === roomId.toLowerCase()
  );

  if (duplicate) {
    alert("Room ID already exists");
    return;
  }

  const newRoom = {
    roomId,
    capacity: Number(capacity),
    floorNo: Number(floorNo),
    nearWashroom,
  };

  setClassrooms([...classrooms, newRoom]);

  // Clear previous allocation result when rooms change
  setAllocationResult(null);

  setRoomId("");
  setCapacity("");
  setFloorNo("");
  setNearWashroom(false);
};

// Allocate Exam Logic (Improved Greedy)
const allocateExam = () => {
  if (!totalStudents || totalStudents <= 0) {
    alert("Enter valid number of students");
    return;
  }

  if (classrooms.length === 0) {
    setAllocationResult({
      success: false,
      message: "No classrooms available",
    });
    return;
  }

  let remaining = Number(totalStudents);

  const sortedRooms = [...classrooms].sort((a, b) => {
    if (a.floorNo === b.floorNo) {
      return b.capacity - a.capacity; // larger capacity first (min rooms)
    }
    return a.floorNo - b.floorNo; // lower floor first
  });

  let allocated = [];
  let totalAllocatedSeats = 0;

  for (let room of sortedRooms) {
    if (remaining <= 0) break;

    allocated.push(room);
    remaining -= room.capacity;
    totalAllocatedSeats += room.capacity;
  }

  if (remaining > 0) {
    setAllocationResult({
      success: false,
      message: "Not enough seats available",
    });
    return;
  }

  setAllocationResult({
    success: true,
    allocated,
    totalRooms: allocated.length,
    totalAllocatedSeats,
    unusedSeats: totalAllocatedSeats - Number(totalStudents),
  });
};

  return (
    <div className="container">
      <h1>College Exam Seat Planner</h1>

      {/* Add Classroom */}
      <div className="card">
        <h2>Add Classroom</h2>
        <input
          placeholder="Room ID"
          value={roomId}
          onChange={(e) => setRoomId(e.target.value)}
        />
        <input
          type="number"
          placeholder="Capacity"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
        />
        <input
          type="number"
          placeholder="Floor No"
          value={floorNo}
          onChange={(e) => setFloorNo(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={nearWashroom}
            onChange={(e) => setNearWashroom(e.target.checked)}
          />
          Near Washroom
        </label>
        <button onClick={addClassroom}>Add Classroom</button>
      </div>

      {/* Classroom List */}
      <div className="card">
        <h2>Classroom List</h2>
        {classrooms.length === 0 ? (
          <p>No classrooms added.</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Room ID</th>
                <th>Capacity</th>
                <th>Floor</th>
                <th>Near Washroom</th>
              </tr>
            </thead>
            <tbody>
              {classrooms.map((room, index) => (
                <tr key={index}>
                  <td>{room.roomId}</td>
                  <td>{room.capacity}</td>
                  <td>{room.floorNo}</td>
                  <td>{room.nearWashroom ? "Yes" : "No"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Allocate Exam */}
      <div className="card">
        <h2>Allocate Exam Seats</h2>
        <input
          type="number"
          placeholder="Total Students"
          value={totalStudents}
          onChange={(e) => setTotalStudents(e.target.value)}
        />
        <button onClick={allocateExam}>Allocate</button>

        {allocationResult && (
          <div className="result">
            {allocationResult.success ? (
              <>
            <h3>Allocated Classrooms:</h3>
            <ul>
              {allocationResult.allocated.map((room, i) => (
                <li key={i}>
                {room.roomId} (Capacity: {room.capacity}, Floor: {room.floorNo})
                </li>
            ))}
            </ul>

    <p><strong>Total Rooms Used:</strong> {allocationResult.totalRooms}</p>
    <p><strong>Total Seats Allocated:</strong> {allocationResult.totalAllocatedSeats}</p>
    <p><strong>Unused Seats:</strong> {allocationResult.unusedSeats}</p>
  </>
) : (
  <p className="error">{allocationResult.message}</p>
)}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;