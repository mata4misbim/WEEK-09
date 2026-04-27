import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <div className="py-5 px-20 bg-gray-400 justify-between flex">
      <h1 className="font-bold text-2xl">
        <Link to="/">NavBar</Link>
      </h1>
      <ul className="gap-x-2 flex text-xl font-semibold text-white">
        <li>
          <Link className="bg-blue-500 p-2 rounded-md" to="/">
            Home
          </Link>
        </li>
        <li>
          <Link className="bg-blue-500 p-2 rounded-md" to="/about">
            About
          </Link>
        </li>
        <li>
          <Link className="bg-blue-500 p-2 rounded-md" to="/products">
            Product
          </Link>
        </li>
      </ul>
    </div>
  );
}
