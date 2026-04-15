// components/Error404.jsx
import React from 'react';
import { Link } from 'react-router';

const Error404 = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100">
      <div className="text-center">
        <h1 className="text-9xl font-bold text-blue-600">404</h1>
        <h2 className="text-3xl font-semibold text-gray-800 mt-4">Page Not Found</h2>
        <p className="text-gray-600 mt-2 max-w-md mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        
        <div className="mt-8 space-x-4">
          <Link
            to="/dashboard"
            className="inline-block bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition duration-300 shadow-md"
          >
            Go to Dashboard
          </Link>
          <Link
            to="/dashboard/contacts"
            className="inline-block bg-green-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-green-700 transition duration-300 shadow-md"
          >
            View Contacts
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-block bg-gray-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-gray-700 transition duration-300 shadow-md"
          >
            Go Back
          </button>
        </div>
        
        <div className="mt-12 text-gray-500">
          <p>Need help? Contact support@example.com</p>
        </div>
      </div>
    </div>
  );
};

export default Error404;