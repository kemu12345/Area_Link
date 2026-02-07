import React from 'react';
import { motion } from 'framer-motion';

// Generic Error State Component
export const ErrorState = ({ 
  title = "Something went wrong", 
  message, 
  onRetry, 
  showRetry = true,
  showBackButton = false,
  backUrl = "/donor/dashboard"
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center min-h-[400px] px-6"
    >
      <div className="text-center max-w-md">
        {/* Error Icon */}
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>

        {/* Error Title */}
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{title}</h2>
        
        {/* Error Message */}
        <p className="text-gray-600 mb-8 leading-relaxed">
          {message || "We encountered an unexpected error. Please try again or contact support if the problem persists."}
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {showRetry && onRetry && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={onRetry}
              className="px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg"
            >
              Try Again
            </motion.button>
          )}
          
          {showBackButton && (
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              href={backUrl}
              className="px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-200 text-center"
            >
              Go Back
            </motion.a>
          )}
        </div>

        {/* Additional Help */}
        <div className="mt-8 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            <strong>Need help?</strong> Contact our support team at{' '}
            <a href="mailto:support@aidlink.org" className="text-purple-600 hover:text-purple-700 font-medium">
              support@aidlink.org
            </a>
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// Network Error State
export const NetworkErrorState = ({ onRetry }) => (
  <ErrorState
    title="Connection Error"
    message="Unable to connect to our servers. Please check your internet connection and try again."
    onRetry={onRetry}
  />
);

// Campaign Not Found Error
export const CampaignNotFoundState = () => (
  <ErrorState
    title="Campaign Not Found"
    message="The campaign you're looking for doesn't exist or has been removed. Browse other active campaigns below."
    showRetry={false}
    showBackButton={true}
    backUrl="/donor/dashboard"
  />
);

// No Campaigns Available State
export const NoCampaignsState = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex flex-col items-center justify-center min-h-[400px] px-6"
  >
    <div className="text-center max-w-md">
      {/* Empty State Icon */}
      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-4">No Active Campaigns</h2>
      
      <p className="text-gray-600 mb-8 leading-relaxed">
        There are no active campaigns at the moment. Check back soon or explore other ways to make a difference.
      </p>

      <div className="space-y-4">
        <a
          href="/donor/stories"
          className="block px-6 py-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-indigo-700 transition-all duration-200 shadow-md hover:shadow-lg text-center"
        >
          Read Impact Stories
        </a>
        
        <a
          href="/donor/profile"
          className="block px-6 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all duration-200 text-center"
        >
          Update Your Profile
        </a>
      </div>
    </div>
  </motion.div>
);

// Loading State
export const LoadingState = ({ message = "Loading..." }) => (
  <div className="flex flex-col items-center justify-center min-h-[400px] px-6">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mb-4"></div>
    <p className="text-gray-600">{message}</p>
  </div>
);
