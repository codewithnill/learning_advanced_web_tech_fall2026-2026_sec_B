import Link from "next/link";
import {initial_courses,max_seats} from "../data";

export default function courses_page(){
  return(
    <div className="page-stack">
      <header className="page-heading">
        <p className="eyebrow">COURSE CATALOG</p>
        <h1>Offered courses</h1>
        <p className="page-intro">Browse this semester’s courses, prerequisites, and available seats.</p>
      </header>

      <div className="content-card table-card">
        <div className="table-scroll">
          <table className="course-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Credits</th>
                <th>Prerequisite</th>
                <th>Seats</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {initial_courses.map((course)=>(
                <tr key={course.code}>
                  <td>
                    <Link className="course-code-link" href={"/registration/courses/"+course.code.replace(" ","-")}>
                      {course.code}
                    </Link>
                  </td>
                  <td>{course.name}</td>
                  <td>{course.credits}</td>
                  <td>{course.prereq.length===0 ? "None":course.prereq.join(", ")}</td>
                  <td>{course.enrolled} / {max_seats}</td>
                  <td>
                    <span className={course.enrolled===max_seats ? "status-tag status-full":"status-tag status-open"}>
                      {course.enrolled===max_seats
                        ? "FULL"
                        : (max_seats-course.enrolled)+" seats left"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}