import Link from "next/link";

export default function Home() {
  return (
    <main
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <h1
        style={{
          fontSize: "3rem",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        Employee Management System
      </h1>

      <p
        style={{
          fontSize: "1.2rem",
          marginBottom: "30px",
        }}
      >
        Welcome to Employee Portal
      </p>

      <Link
        href="/login"
        style={{
          padding: "12px 30px",
          background: "#2563eb",
          color: "#fff",
          borderRadius: "8px",
          textDecoration: "none",
          fontWeight: "bold",
        }}
      >
        Go to Login
      </Link>
    </main>
  );
}