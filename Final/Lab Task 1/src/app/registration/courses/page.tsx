import Link from "next/link";
import {initial_courses,max_seats} from "../data";

export default function courses_page(){
  return(
    <div>
      <h1>Offered Courses</h1>
      <table>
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
                <Link href={"/registration/courses/"+course.code.replace(" ","-")}>
                  {course.code}
                </Link>
              </td>
              <td>{course.name}</td>
              <td>{course.credits}</td>
              <td>{course.prereq.length===0 ? "None":course.prereq.join(", ")}</td>
              <td>{course.enrolled} / {max_seats}</td>
              <td>
                {course.enrolled===max_seats
                  ? "FULL"
                  : (max_seats-course.enrolled)+" seats left"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}