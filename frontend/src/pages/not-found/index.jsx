import { Link } from "react-router-dom";
const NotFound = () => {
  return (
     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-6">
      <h1 className="text-9xl font-extrabold text-gray-400 tracking-widest">404</h1>
      <div className="bg-custom-green text-white px-2 text-sm rounded rotate-12 absolute">
        Page Not Found
      </div>
      <p className="mt-6 text-gray-600 text-center max-w-md">
        Oops! The page you’re looking for doesn’t exist or has been moved.
      </p>
      <Link
        to="/"
        className="mt-6 px-6 py-3 text-white bg-custom-green hover:scale-110 rounded-xl shadow transition-all"
      >
        Back to Home
      </Link>
    </div>
  )
}

export default NotFound