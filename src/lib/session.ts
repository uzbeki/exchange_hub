import { getIronSession, type SessionOptions } from "iron-session";
import { cookies } from "next/headers";
import { env } from "./env";

export interface AdminSession {
  isAdmin?: boolean;
}

const sessionOptions: SessionOptions = {
  password: env.sessionSecret,
  cookieName: "tg_admin",
  cookieOptions: {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
  },
};

export async function getAdminSession() {
  const cookieStore = await cookies();
  return getIronSession<AdminSession>(cookieStore, sessionOptions);
}

export async function isAdmin(): Promise<boolean> {
  const session = await getAdminSession();
  return Boolean(session.isAdmin);
}
