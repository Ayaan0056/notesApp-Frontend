import React from "react";

const VerificationSuccess = () => {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-green-50 text-center">
      <div className="bg-white shadow-lg rounded-2xl p-10 max-w-md">
        <h1 className="text-3xl font-bold text-green-600 mb-4">
          ✅ Email Verified Successfully!
        </h1>
        <p className="text-gray-700 mb-6">
          Your email has been verified. You can now log in and start using your account.
        </p>
        <a
          href="/login"
          className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700 transition"
        >
          Go to Login
        </a>
      </div>
    </div>
  );
};

export default VerificationSuccess;
