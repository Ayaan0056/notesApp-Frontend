import React from "react";

const VerificationFailed = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-red-50 text-center">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-md">
        <h1 className="text-3xl font-bold text-red-600 mb-4">
          Verification Failed
        </h1>
        <p className="text-gray-700 mb-6">
          The verification link is invalid or has expired. Please register again.
        </p>
        <a
          href="/register"
          className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 transition"
        >
          Go to Registration
        </a>
      </div>
    </div>
  );
};

export default VerificationFailed;