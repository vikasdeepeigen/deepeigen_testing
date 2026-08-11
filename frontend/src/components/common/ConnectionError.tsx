import React from 'react';
import { Link } from 'react-router-dom';
import logo_svg from '../../assets/Logo/deepeigen.svg';
import connectionErrorIllustration from '../../assets/Media/Images/error-illustration.png';

interface ConnectionErrorProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  fullPage?: boolean;
}

export const ConnectionError: React.FC<ConnectionErrorProps> = ({
  title = "Connection Error",
  message = "Something went wrong. Try refreshing the page or check your service provider.",
  onRetry,
  fullPage = false,
}) => {
  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    } else {
      window.location.reload();
    }
  };

  const content = (
    <div className="w-full max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-12">
      {/* Left Column: Logo, Error Heading, Subtext, Buttons */}
      <div className="w-full md:w-1/2 flex flex-col items-start text-left">
        {/* Deep Eigen Logo */}
        <div className="mb-8">
          <img
            src={logo_svg}
            alt="Deep Eigen"
            className="h-10 sm:h-12 w-auto object-contain"
          />
        </div>

        {/* Connection Error Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold text-gray-900 mb-4 tracking-tight">
          {title}
        </h1>

        {/* Error Description Subtext */}
        <p className="text-gray-500 text-base sm:text-lg mb-8 leading-relaxed max-w-md">
          {message}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-4">
          <button
            onClick={handleRetry}
            className="inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#174cd2] hover:bg-[#123bb0] text-white font-medium rounded-lg shadow-sm hover:shadow transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#174cd2]/50 active:scale-95 text-base"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
              />
            </svg>
            Try Again
          </button>

          <Link
            to="/"
            className="inline-flex items-center justify-center px-7 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gray-300 active:scale-95 text-base"
          >
            Back to Home
          </Link>
        </div>
      </div>

      {/* Right Column: Illustration Graphic */}
      <div className="w-full md:w-1/2 flex justify-center items-center">
        <img
          src={connectionErrorIllustration}
          alt="Connection Error Illustration"
          className="w-full max-w-[520px] h-auto object-contain select-none"
        />
      </div>
    </div>
  );

  if (fullPage) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center py-12">
        {content}
      </div>
    );
  }

  return (
    <div className=" bg-white flex items-center justify-center w-full">
      {content}
    </div>
  );
};

export default ConnectionError;
