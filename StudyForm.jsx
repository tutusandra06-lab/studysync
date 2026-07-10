import { useState } from "react";
import Button from "./Button";

function StudyForm() {
	const [course, setCourse] = useState("");
	const [timeSlot, setTimeSlot] = useState("");

	function handleSubmit(event) {
		event.preventDefault();

		console.log({
			course,
			timeSlot,
		});
	}

	return (
		<form onSubmit={handleSubmit}>
			<h2>Find Study Partners</h2>

			<label>Course</label>
			<select
				value={course}
				onChange={(e) => setCourse(e.target.value)}
			>
				<option value="">Select Course</option>
				<option>Computer Architecture</option>
				<option>Calculus</option>
				<option>Statistics</option>
				<option>Programming</option>
			</select>

			<br /><br />

			<label>Time Slot</label>
			<select
				value={timeSlot}
				onChange={(e) => setTimeSlot(e.target.value)}
			>
				<option value="">Select Time</option>
				<option>Morning</option>
				<option>Afternoon</option>
				<option>Evening</option>
			</select>

			<br /><br />

			<Button label="Find Matches" />
		</form>
	);
}

export default StudyForm;
