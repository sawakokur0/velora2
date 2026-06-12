import { useState } from "react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] =
    useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({
      email,
      password,
    });
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="
          w-full
          max-w-md
          bg-white
          dark:bg-slate-900
          border
          border-slate-200
          dark:border-slate-800
          rounded-3xl
          p-8
        "
      >
        <h1 className="text-3xl font-bold mb-6">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="
            w-full
            p-3
            rounded-xl
            border
            mb-4
          "
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="
            w-full
            p-3
            rounded-xl
            border
            mb-6
          "
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          className="
            w-full
            py-3
            rounded-xl
            bg-cyan-500
            text-black
            font-semibold
          "
        >
          Login
        </button>
      </form>
    </div>
  );
}