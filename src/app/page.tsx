"use client";

import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";

export default function HomePage() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function greet() {
    const message = await invoke<string>("greet", { name });
    setGreetMsg(message);
  }

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <h1 className="text-4xl font-bold mb-8">Welcome to Tauri + Next.js</h1>

      <form
        className="flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          greet();
        }}
      >
        <input
          id="greet-input"
          className="border rounded px-3 py-2"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="이름을 입력하세요..."
        />
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          인사하기
        </button>
      </form>

      {greetMsg && <p className="mt-4 text-lg">{greetMsg}</p>}
    </main>
  );
}
