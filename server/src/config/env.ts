import "dotenv/config";

const requireEnv = (name: string): string => {
  const value = process.env[name];

  if (!value || !value.trim()) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
};

export const env = {
  PORT: process.env.PORT || 3001,
  MONGO_URI: requireEnv("MONGO_URI"),
  JWT_SECRET: requireEnv("JWT_SECRET"),
  CLIENT_URL: requireEnv("CLIENT_URL"),
};
