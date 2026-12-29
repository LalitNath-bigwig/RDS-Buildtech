import { createHash, createHmac, timingSafeEqual } from "node:crypto";

// The admin login comes from .env.local. No database is used.
const { ADMIN_ID, ADMIN_PASSWORD, ADMIN_SECRET } = process.env;
const WEEK = 7 * 24 * 60 * 60; // seconds

export const COOKIE = "rds_admin";
export const loginReady = Boolean(ADMIN_ID && ADMIN_PASSWORD && ADMIN_SECRET);

export const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: WEEK,
};

const hash = (text) => createHash("sha256").update(text).digest();
const same = (a, b) => timingSafeEqual(hash(a), hash(b));

const sign = (expires) =>
  createHmac("sha256", ADMIN_SECRET)
    .update(`${ADMIN_ID}:${ADMIN_PASSWORD}:${expires}`)
    .digest("hex");

export function checkLogin(username, password) {
  return loginReady && same(username, ADMIN_ID) && same(password, ADMIN_PASSWORD);
}

// The cookie value: when the login ends, plus a signature that cannot be faked.
export function createToken() {
  const expires = Date.now() + WEEK * 1000;
  return `${expires}.${sign(expires)}`;
}

export function isLoggedIn(token) {
  if (!loginReady || !token) return false;
  const [expires, signature = ""] = token.split(".");
  return Number(expires) > Date.now() && same(signature, sign(expires));
}
