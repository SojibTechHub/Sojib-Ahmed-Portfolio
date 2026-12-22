const requiredVars = ['MONGODB_URI', 'JWT_SECRET'];

export const validateEnv = () => {
  if (!process.env.JWT_EXPIRES_IN) {
    process.env.JWT_EXPIRES_IN = '7d';
  }
  const missing = requiredVars.filter((v) => !process.env[v]);
  if (missing.length > 0) {
    console.warn(`Missing environment variables: ${missing.join(', ')}`);
    if (!process.env.VERCEL) {
      process.exit(1);
    }
  }
};
