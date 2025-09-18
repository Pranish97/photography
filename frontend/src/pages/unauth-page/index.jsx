import { Link } from "react-router-dom";
import { Lock } from "lucide-react";

const UnauthPage = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50 px-6">
      <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md text-center">
        <div className="flex justify-center mb-6">
          <div className="bg-red-100 p-4 rounded-full">
            <Lock className="w-12 h-12 text-custom-green" />
          </div>
        </div>

        <h1 className="text-2xl font-semibold text-gray-800">Access Denied</h1>
        <p className="mt-3 text-gray-600">
          You don’t have permission to view this page.  
          Please log in with the correct account to continue.
        </p>

        <div className="mt-6 flex flex-col gap-3">
          <Link
            to="/auth/login"
            className="px-6 py-3 bg-custom-green text-white rounded-xl shadow hover:scale-110 curosr-pointer transition-all"
          >
            Go to Login
          </Link>
          <Link
            to="/"
            className="px-6 py-3 bg-gray-100 text-gray-800 rounded-xl hover:bg-gray-200 transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default UnauthPage;
