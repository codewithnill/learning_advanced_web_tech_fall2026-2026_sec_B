"use client";

import {useState} from "react";
import {initial_courses,max_seats,max_credits,student} from "../data";

export default function register_page(){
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

  return(
    <div>
      <h1>Register Courses</h1>

      {courses.map((course)=>(
        <div key={course.code}>
          <h2>{course.code} - {course.name}</h2>
          <p>Credits: {course.credits}</p>
          <p>Prerequisite: {course.prereq.length===0 ? "None":course.prereq.join(", ")}</p>
          <p>Seats: {course.enrolled} / {max_seats}</p>
          <p>
            {course.enrolled===max_seats
              ? "FULL"
              : (max_seats-course.enrolled)+" seats left"}
          </p>
          <button onClick={()=>take_course(course.code)}>Take</button>
        </div>
      ))}

      {message && (
        <p style={{color:is_success ? "green":"red"}}>{message}</p>
      )}
    </div>
  );
}