import React from 'react';
import { useNavigate } from 'react-router-dom';

const PageNotFound = () => {
  const navigate = useNavigate();

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-white text-center px-4">
      
      {/* Centered Image */}
      <div className="w-full flex justify-center">
        <img
          src="src/assets/pnf.jpg"
          alt="Page Not Found"
          className="mb-6"
          style={{ maxWidth: "250px", width: "100%", height: "250px" }}
        />
      </div>

      {/* Centered Button */}
      <div className="flex justify-center">
        <button
          onClick={handleGoHome}
          className="px-6 py-3 mt-2 bg-success text-light font-semibold rounded-5 btn btn-lg hover:bg-green-800 transition text-lg"
        >
          Go Back Home
        </button>
      </div>
      
    </div>
  );
};

export default PageNotFound;