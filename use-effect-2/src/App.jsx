import { useState, useEffect } from "react";

export default function App() {
  const [count, setCount] = useState(0);

  // 1️⃣ dijalankan sekali saat komponen pertama kali muncul (mount)
  useEffect(() => {
    console.log("Komponen muncul pertama kali ✅");

    return () => {
      console.log("Komponen hilang ❌");
    };
  }, []);

  // 2️⃣ dijalankan setiap kali count berubah
  useEffect(() => {
    console.log("Count berubah ➡️", count);
  }, [count]);

  // 3️⃣ dijalankan setiap kali ada re-render (tanpa dependency)
  useEffect(() => {
    console.log("Komponen dirender ulang 🔄");
  });

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Tambah</button>
      <button onClick={() => setCount(count - 1)}>Kurang</button>
    </div>
  );
}
