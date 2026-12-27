import dotent from "dotenv";
dotent.config();

function validateEnv(env: string) {
  if (!process.env[env]) {
    throw new Error(`provide env ${env} `);
  }
  return process.env[env];
}

export const ENV = {
  get GROQ_API_KEY() {
    return validateEnv("GROQ_API_KEY");
  },
  get FRONTEND_URL() {
    return validateEnv("FRONTEND_URL");
  },
};
