import React, { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { MdMail } from "react-icons/md";

function App() {
  const [open, setOpen] = useState(false);
  return (
    <div className="h-[100vh] flex flex-col items-center justify-center text-white">
      <div className="h-[390px] w-80 bg-blue-600 px-6 my-4">
        <div
          className={`${
            open
              ? "translate-y-[25px] transition-all"
              : "translate-y-[400px] transition-all"
          }`}
        >
          <h2 className="text-3xl font-bold pb-6 text-center">Register</h2>
          <form className="flex flex-col items-center" action="">
            <div className="w-full relative">
              <input
                className="border border-gray-200 w-full rounded-full py-2 px-4 my-2 bg-transparent"
                placeholder="Username"
                type="text"
              />
              <FaUser className="absolute top-[35%] right-3" />
            </div>
            <div className="w-full relative">
              <input
                className="border border-gray-200 w-full rounded-full py-2 px-4 my-2 bg-transparent"
                placeholder="Email"
                type="email"
              />
              <MdMail className="absolute top-[35%] right-3" />
            </div>
            <div className="w-full relative">
              <input
                className="border border-gray-200 w-full rounded-full py-2 px-4 my-2 bg-transparent"
                placeholder="Password"
                type="password"
              />
              <FaLock className="absolute top-[35%] right-3" />
            </div>
            <button className="my-2 py-2 w-full rounded-full bg-blue-600">
              Register
            </button>
            <span>
              Already have an account
              <span onClick={() => setOpen(!open)}>Login</span>
            </span>
          </form>
        </div>
        <div
          className={`${
            !open
              ? "translate-y-[-310px] transition-all"
              : "translate-y-[400px] transition-all"
          }`}
        >
          <h2 className="text-3xl font-bold pb-6 text-center">Login</h2>
          <form className="flex flex-col items-center" action="">
            <div className="w-full relative">
              <input
                className="border border-gray-200 w-full rounded-full py-2 px-4 my-2 bg-transparent"
                placeholder="Email"
                type="email"
              />
              <MdMail className="absolute top-[35%] right-3" />
            </div>
            <div className="w-full relative">
              <input
                className="border border-gray-200 w-full rounded-full py-2 px-4 my-2 bg-transparent"
                placeholder="Password"
                type="password"
              />
              <FaLock className="absolute top-[35%] right-3" />
            </div>
            <button className="my-2 py-2 w-full rounded-full bg-blue-600">
              Login
            </button>
            <span>
              Don&apos;t have an account?
              <span onClick={() => setOpen(!open)}>Register</span>
            </span>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
