import Link from "next/link";
import {student} from "./data";

export default function registration_home(){
  return(
    <div className="page-stack">
      <header className="page-heading">
        <p className="eyebrow">AIUB · COURSE REGISTRATION</p>
        <h1>Course Registration</h1>
        <p className="page-intro">Review your student information and registration rules before choosing courses.</p>
      </header>

      <section className="content-card">
        <p className="eyebrow">STUDENT PROFILE</p>
        <h2>{student.name}</h2>
        <p className="muted-text">Student ID: {student.id}</p>
        <h3 className="subheading">Completed courses</h3>
        <div className="tag-list">
          {student.completed.map((course)=>(
            <span className="course-tag" key={course}>{course}</span>
          ))}
        </div>
      </section>

      <section className="content-card">
        <p className="eyebrow">BEFORE YOU REGISTER</p>
        <h2>Registration rules</h2>
        <ol className="rule-list">
          <li>You cannot register for a course more than once.</li>
          <li>You must complete every prerequisite first.</li>
          <li>The course must have an available seat.</li>
          <li>Your total registered credits cannot exceed 17.</li>
        </ol>
      </section>

      <Link className="action-link" href="/registration/register">Start registration</Link>
    </div>
  );
}