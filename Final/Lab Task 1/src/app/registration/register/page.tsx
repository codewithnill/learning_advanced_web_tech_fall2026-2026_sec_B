"use client";

import {useState} from "react";
import {initial_courses,max_seats,max_credits,student} from "../data";

function RegisteredList({
  courses,
  on_drop,
}:{
  courses:typeof initial_courses;
  on_drop:(code:string)=>void;
}){
  if(courses.length===0){
    return <p>No registered courses.</p>;
  }

  return(
    <div>
      {courses.map((course)=>(
        <div key={course.code}>
          <p>{course.code} - {course.name} ({course.credits} credits)</p>
          <button onClick={()=>on_drop(course.code)}>Drop</button>
        </div>
      ))}
    </div>
  );
}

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
    <div>
      <h1>Register Courses</h1>

      <h2>Offered Courses</h2>
      {courses.map((course)=>(
        <div key={course.code}>
          <h3>{course.code} - {course.name}</h3>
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

      <h2>Registered Courses</h2>
      <RegisteredList courses={registered} on_drop={drop_course} />
      <p>Total credits: {total_credits} / {max_credits}</p>

      {message && (
        <p style={{color:is_success ? "green":"red"}}>{message}</p>
      )}
    </div>
  );
}