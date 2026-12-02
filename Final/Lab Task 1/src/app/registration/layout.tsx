import Link from "next/link";
import type { ReactNode } from "react";

export default function registration_layout({children}:{children:ReactNode}){
  return(
    <div>
      <nav>
        <Link href="/registration">Home</Link>{" | "}
        <Link href="/registration/courses">Courses</Link>{" | "}
        <Link href="/registration/courses/CSC-2106">Course detail</Link>{" | "}
        <Link href="/registration/register">Register</Link>
      </nav>
      <main>{children}</main>
    </div>
  );
}