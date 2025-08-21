import { useEffect, useRef, useState } from "react";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui", padding: 16, maxWidth: 720, margin: "0 auto" }}>
      <h1>React Hooks Demo</h1>
      <p>Latihan: useState + useEffect (mount, dependency, cleanup), form & list.</p>

      <Section title="1) Counter (useEffect dengan dependency)">
        <Counter />
      </Section>

      <Section title="2) Contacts (Form + Persist ke localStorage)">
        <Contacts />
      </Section>

      <Section title="3) Fetch Users (useEffect + cleanup AbortController)">
        <Users />
      </Section>
    </div>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ padding: 16, border: "1px solid #eee", borderRadius: 12, margin: "16px 0" }}>
      <h2 style={{ marginTop: 0 }}>{title}</h2>
      {children}
    </div>
  );
}

/* 1) Counter: update document.title setiap count berubah */
function Counter() {
  const [count, setCount] = useState(0);

  // Jalan saat count berubah (dependency: [count])
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <p>Count: <b>{count}</b></p>
      <button onClick={() => setCount((c) => c + 1)}>Tambah</button>{" "}
      <button onClick={() => setCount(0)}>Reset</button>
      <p style={{ color: "#666", fontSize: 14 }}>
        Coba klik, lalu lihat judul tab browser ikut berubah.
      </p>
    </div>
  );
}

/* 2) Contacts: form terkontrol + simpan ke localStorage
   - useEffect([]) saat mount untuk load data awal
   - useEffect([items]) untuk sync ke localStorage */
function Contacts() {
  const nameRef = useRef(null);

  // Load awal dari localStorage saat mount (sekali)
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem("contacts");
    return saved ? JSON.parse(saved) : [];
  });

  const [form, setForm] = useState({ name: "", email: "" });

  // Simpan setiap ada perubahan items
  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(items));
  }, [items]);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;

    setItems((prev) => [...prev, { id: Date.now(), ...form }]);
    setForm({ name: "", email: "" });
    nameRef.current?.focus(); // useRef: fokuskan kembali ke input nama
  };

  const remove = (id) => setItems((prev) => prev.filter((it) => it.id !== id));

  return (
    <>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, maxWidth: 420 }}>
        <input
          ref={nameRef}
          placeholder="Nama"
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
        />
        <input
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
        />
        <button type="submit">Tambah Kontak</button>
      </form>

      <ul>
        {items.length === 0 && <li>Tidak ada kontak. Tambahkan di atas.</li>}
        {items.map((it) => (
          <li key={it.id} style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <span>{it.name} — {it.email}</span>
            <button onClick={() => remove(it.id)}>Hapus</button>
          </li>
        ))}
      </ul>
    </>
  );
}

/* 3) Fetch Users: ambil data saat mount + cleanup
   - useEffect([]) → fetch sekali
   - return () => controller.abort() → cleanup saat unmount */
function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");
    fetch("https://jsonplaceholder.typicode.com/users", { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error("Gagal memuat data");
        return r.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => {
        if (err.name !== "AbortError") setError(err.message || "Error");
      })
      .finally(() => setLoading(false));

    // cleanup: batalkan request jika komponen unmount
    return () => controller.abort();
  }, []);

  if (loading) return <p>Mengambil data…</p>;
  if (error) return <p style={{ color: "crimson" }}>Error: {error}</p>;

  return (
    <ul>
      {users.map((u) => (
        <li key={u.id}>{u.name} — {u.email}</li>
      ))}
    </ul>
  );
}
