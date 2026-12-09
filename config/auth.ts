
import { betterAuth } from "better-auth";
import { firestoreAdapter } from "better-auth-firestore";

const trustedOrigins = Array.from(
  new Set(
    [
      "http://localhost:3000",
      process.env.BETTER_AUTH_URL,
      process.env.NEXT_PUBLIC_APP_URL,
    ].filter((origin): origin is string => Boolean(origin))
  )
);

export const auth = betterAuth({
  database: firestoreAdapter({
    projectId : process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    maxPasswordLength: 128,
    autoSignIn: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  session: {
    expiresIn: 60 * 60 * 24 * 7, // 7 días
    updateAge: 60 * 60 * 24, // Se renueva cada 24 horas
  },
  rateLimit: {
    enabled: true,
    window: 60, // ventana general de 60 segundos
    max: 100, // máximo 100 peticiones generales por ventana
    storage: process.env.NODE_ENV === "production" ? "database" : "memory",
    customRules: {
      "/sign-in/email": {
        window: 60,
        max: 5, // máximo 5 intentos de login por minuto
      },
      "/sign-up/email": {
        window: 60,
        max: 5, // máximo 5 registros por minuto
      },
    },
  },
  trustedOrigins,
  advanced: {
    useSecureCookies: process.env.NODE_ENV === "production",
  },
});
