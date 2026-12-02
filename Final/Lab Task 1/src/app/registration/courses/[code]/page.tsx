import Link from "next/link";
import {notFound} from "next/navigation";
import {initial_courses,student,max_seats} from "../../data";

export default async function course_detail_page({
  params,
}:{
  params:Promise<{code:string}>;
}){
  const {code}=await params;
  const course=initial_courses.find(
    (item)=>item.code.replace(" ","-")===code
  );

  if(!course){
    notFound();
  }

  const missing_prereq=course.prereq.find(
    (item)=>!student.completed.includes(item)
  );

  return(
    <div>
      <h1>{course.name}</h1>
      <p>Code: {course.code}</p>
      <p>Credits: {course.credits}</p>
      <p>Prerequisite: {course.prereq.length===0 ? "None":course.prereq.join(", ")}</p>
      <p>Seats: {course.enrolled} / {max_seats}</p>

      {missing_prereq
        ? <p>Not eligible: missing {missing_prereq}</p>
        : <p>Eligible</p>}

      <Link href="/registration/courses">Back to courses</Link>
    </div>
  );
}