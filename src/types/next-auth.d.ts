import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: "ADMIN" | "EMPLEADO";
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: "ADMIN" | "EMPLEADO";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: "ADMIN" | "EMPLEADO";
  }
}
