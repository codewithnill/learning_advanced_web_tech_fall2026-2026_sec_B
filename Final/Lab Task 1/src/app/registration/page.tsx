import Link from "next/link";
import {student} from "./data";

export default function registration_home(){
  return(
    <div>
      <h1>AIUB Course Registration System</h1>
      <h2>Student Information</h2>
      <p>Name: {student.name}</p>
      <p>ID: {student.id}</p>
      <p>Completed courses: {student.completed.join(", ")}</p>

      <h2>Registration Rules</h2>
      <ol>
        <li>You cannot register for a course more than once.</li>
        <li>You must complete every prerequisite first.</li>
        <li>The course must have an available seat.</li>
        <li>Your total registered credits cannot exceed 17.</li>
      </ol>

      <Link href="/registration/register">Start registration</Link>
    </div>
  );
}