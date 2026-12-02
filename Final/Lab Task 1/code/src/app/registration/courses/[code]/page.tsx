import Link from "next/link";
import {notFound} from "next/navigation";
import {initial_courses,student,max_seats} from "../../data";

export const instant=false;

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
    <div className="page-stack">
      <header className="page-heading">
        <p className="eyebrow">COURSE DETAILS</p>
        <h1>{course.name}</h1>
        <p className="page-intro">Review course requirements and current seat availability.</p>
      </header>

      <section className="content-card detail-card">
        <div className="detail-grid">
          <div><span className="detail-label">Course code</span><strong>{course.code}</strong></div>
          <div><span className="detail-label">Credits</span><strong>{course.credits}</strong></div>
          <div><span className="detail-label">Prerequisite</span><strong>{course.prereq.length===0 ? "None":course.prereq.join(", ")}</strong></div>
          <div><span className="detail-label">Seats</span><strong>{course.enrolled} / {max_seats}</strong></div>
        </div>

        {missing_prereq
          ? <p className="eligibility eligibility-no">Not eligible: missing {missing_prereq}</p>
          : <p className="eligibility eligibility-yes">Eligible to register</p>}

        <Link className="text-link" href="/registration/courses">Back to courses</Link>
      </section>
    </div>
  );
}