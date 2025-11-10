"use client"
import Image from "next/image";
import { useState } from "react";
export default function Home() {
  const [count,setcount] = useState(0);
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <div className="text-center">
        <h1>Incrementar el numero</h1>
        <button className="w-[100px] h-[30px] rounded-tl-sm bg-amber-300 cursor-pointer" onClick={() => setcount(count + 1)}>Aumentar</button>
        <h2>{count}</h2>
      </div>
    </div>
  );
}
