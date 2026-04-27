import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  const nevigate = useNavigate();

  const handleNevigate = () => {
    nevigate("/about");
  };

  return (
    <div className="text-center">
      <h1 className="text-2xl font-bold">Home</h1>
      <button
        onClick={handleNevigate}
        className="text-xl
       m-2 p-2 bg-blue-400 rounded-md"
      >
        Go to About
      </button>
      <Link to="/about">Go to About</Link>
      <div>
        <Link to="/products">Go to Product</Link>
      </div>
    </div>
  );
}
