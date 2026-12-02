"use client";

import {useState} from "react";
import {initial_courses,max_seats} from "../data";

export default function register_page(){
  const [courses]=useState(initial_courses);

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
        </div>
      ))}
    </div>
  );
}