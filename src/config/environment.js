const requiredEnvVars = [
  'REACT_APP_BACKEND_URL',
  'REACT_APP_LIVEKIT_URL'
];

const validateEnvironment = () => {
  const missing = requiredEnvVars.filter(envVar => !process.env[envVar]);
  
  if (missing.length > 0) {
    console.error(`❌ Missing required environment variables: ${missing.join(', ')}`);
    throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
  }
};

validateEnvironment();

export const config = {
  backendUrl: process.env.REACT_APP_BACKEND_URL,
  livekitUrl: process.env.REACT_APP_LIVEKIT_URL,
  environment: process.env.REACT_APP_ENVIRONMENT || 'development',
  isDevelopment: process.env.NODE_ENV === 'development',
  isProduction: process.env.NODE_ENV === 'production'
};

console.log('🔧 Environment loaded:', {
  environment: config.environment,
  backendUrl: config.backendUrl,
  livekitUrl: config.livekitUrl,
  isDevelopment: config.isDevelopment
});
