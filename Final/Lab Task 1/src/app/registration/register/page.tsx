"use client";

import {useState} from "react";
import {initial_courses,max_seats,max_credits,student} from "../data";

function CourseCard({
  course,
  on_take,
}:{
  course:typeof initial_courses[number];
  on_take:(code:string)=>void;
}){
  return(
    <article className="course-card">
      <h3>{course.code} - {course.name}</h3>
      <p className="muted-text">{course.credits} credits · {course.prereq.length===0 ? "No prerequisite": "Prerequisite: "+course.prereq.join(", ")}</p>
      <div className="course-card-footer">
        <span className="seat-count">{course.enrolled} / {max_seats} seats</span>
        <span className={course.enrolled===max_seats ? "status-tag status-full":"status-tag status-open"}>
          {course.enrolled===max_seats ? "FULL":(max_seats-course.enrolled)+" left"}
        </span>
      </div>
      <button onClick={()=>on_take(course.code)}>Take</button>
    </article>
  );
}

function RegisteredList({
  courses,
  on_drop,
}:{
  courses:typeof initial_courses;
  on_drop:(code:string)=>void;
}){
  if(courses.length===0){
    return <p className="empty-message">No registered courses yet.</p>;
  }

  return(
    <div className="registered-list">
      {courses.map((course)=>(
        <div className="registered-row" key={course.code}>
          <div>
            <strong>{course.code}</strong>
            <p className="muted-text">{course.name} · {course.credits} credits</p>
          </div>
          <button onClick={()=>on_drop(course.code)}>Drop</button>
        </div>
      ))}
    </div>
  );
}

export default function Register_Page(){
  const [courses,setCourses]=useState(initial_courses);
  const [registered,setRegistered]=useState<typeof initial_courses>([]);
  const [message,setMessage]=useState("");
  const [is_success,setIs_success]=useState(true);

  function take_course(code:string){
    const course=courses.find((item)=>item.code===code);

    if(!course) return;

    if(registered.some((item)=>item.code===code)){
      setMessage("You have already taken "+course.name+".");
      setIs_success(false);
      return;
    }

    const missing_prereq=course.prereq.find(
      (item)=>!student.completed.includes(item)
    );

    if(missing_prereq){
      setMessage("Cannot take "+course.name+". Prerequisite not completed: "+missing_prereq+".");
      setIs_success(false);
      return;
    }

    if(course.enrolled>=max_seats){
      setMessage(course.code+" is FULL ("+max_seats+"/"+max_seats+").");
      setIs_success(false);
      return;
    }

    const total_credits=registered.reduce((sum,item)=>sum+item.credits,0);

    if(total_credits+course.credits>max_credits){
      setMessage("Cannot take "+course.name+". Credit limit is "+max_credits+" (you have "+total_credits+" cr).");
      setIs_success(false);
      return;
    }

    setRegistered([...registered,course]);
    setCourses(courses.map((item)=>item.code===code
      ? {...item,enrolled:item.enrolled+1}
      : item
    ));
    setMessage(course.name+" registered successfully.");
    setIs_success(true);
  }

  function drop_course(code:string){
    const course=registered.find((item)=>item.code===code);

    if(!course) return;

    setRegistered(registered.filter((item)=>item.code!==code));
    setCourses(courses.map((item)=>item.code===code
      ? {...item,enrolled:item.enrolled-1}
      : item
    ));
    setMessage(course.name+" dropped successfully.");
    setIs_success(true);
  }

  const total_credits=registered.reduce((sum,item)=>sum+item.credits,0);

  return(
    <div className="page-stack">
      <header className="page-heading">
        <p className="eyebrow">REGISTRATION</p>
        <h1>Select your courses</h1>
        <p className="page-intro">Choose courses that meet your prerequisites and fit your credit limit.</p>
      </header>

      <section className="rules-strip">
        <strong>Check before taking a course:</strong>
        <span>No duplicates</span>
        <span>Prerequisites completed</span>
        <span>Open seats</span>
        <span>17 credits maximum</span>
      </section>

      <div className="register-layout">
        <section className="course-section">
          <div className="section-heading">
            <h2>Offered courses</h2>
            <span>{courses.length} courses</span>
          </div>
          <div className="course-grid">
            {courses.map((course)=>(
              <CourseCard
                key={course.code}
                course={course}
                on_take={take_course}
              />
            ))}
          </div>
        </section>

        <aside className="register-sidebar">
          <section className="content-card register-summary">
            <p className="eyebrow">YOUR REGISTRATION</p>
            <h2>Registered courses</h2>
            <p className="credit-total"><span>Total credits</span><strong>{total_credits} / {max_credits}</strong></p>
            {message
              ? <p className={is_success ? "feedback feedback-success":"feedback feedback-error"} role="status">{message}</p>
              : <p className="feedback feedback-empty">Choose a course to see the result here.</p>}
            <RegisteredList courses={registered} on_drop={drop_course} />
          </section>
        </aside>
      </div>
    </div>
  );
}