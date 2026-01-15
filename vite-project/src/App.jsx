import React, { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { MdMail } from "react-icons/md";

export default function App() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center text-white">
      {/* MAIN ANIMATED GRADIENT */}
      <div
        className="
          absolute inset-0
          bg-gradient-to-br
          from-[#0b1026] via-[#4b1bb8] to-[#ff2bd6]
          bg-[length:300%_300%]
          animate-[gradientMove_14s_ease-in-out_infinite]
        "
      />

      {/* MOVING GLOW LAYER (makes animation more visible) */}
      <div className="absolute inset-0 opacity-50 blur-3xl animate-[floatGlow_10s_ease-in-out_infinite]">
        <div className="absolute -top-24 -left-24 h-72 w-72 rounded-full bg-pink-500/60" />
        <div className="absolute top-1/3 -right-24 h-72 w-72 rounded-full bg-blue-500/60" />
        <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-purple-500/60" />
      </div>

      {/* DARK OVERLAY (improves readability) */}
      <div className="absolute inset-0 bg-black/35" />

      {/* CONTENT */}
      <div className="relative z-10">
        {/* Glass Card */}
        <div
          className="
            h-[420px] w-[320px]
            rounded-xl px-6 py-6 overflow-hidden
            bg-white/10 backdrop-blur-xl
            border border-white/20 shadow-2xl
          "
        >
          {/* REGISTER */}
          <div
            className={`${
              open ? "translate-y-0" : "translate-y-[450px]"
            } transition-all duration-700`}
          >
            <h2 className="text-3xl font-bold text-center mb-6">Register</h2>

            <form className="flex flex-col items-center">
              <Input icon={<FaUser />} placeholder="Username" />
              <Input icon={<MdMail />} placeholder="Email" type="email" />
              <Input icon={<FaLock />} placeholder="Password" type="password" />

              <button className="w-full h-12 rounded-full bg-blue-600 mt-4 font-semibold">
                Register
              </button>

              <span
                onClick={() => setOpen(false)}
                className="mt-4 cursor-pointer text-sm opacity-90"
              >
                Login
              </span>
            </form>
          </div>

          {/* LOGIN */}
          <div
            className={`${
              !open ? "-translate-y-[260px]" : "translate-y-[450px]"
            } transition-all duration-700`}
          >
            <h2 className="text-3xl font-bold text-center mb-6">Login</h2>

            <form className="flex flex-col items-center">
              <Input icon={<MdMail />} placeholder="Email" type="email" />
              <Input icon={<FaLock />} placeholder="Password" type="password" />

              <button className="w-full h-12 rounded-full bg-blue-600 mt-4 font-semibold">
                Login
              </button>

              <span
                onClick={() => setOpen(true)}
                className="mt-4 cursor-pointer text-sm opacity-90"
              >
                Register
              </span>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

function Input({ icon, placeholder, type = "text" }) {
  return (
    <div className="w-full relative my-2">
      <input
        type={type}
        placeholder={placeholder}
        className="
          w-full h-12 rounded-full
          bg-transparent border border-white/40
          px-5 pr-12 text-white
          placeholder-white/70
          focus:outline-none
        "
      />
      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80">
        {icon}
      </span>
    </div>
  );
}
