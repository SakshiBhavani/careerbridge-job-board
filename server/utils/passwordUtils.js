import { pbkdf2Sync, randomBytes, timingSafeEqual } from "crypto";

const ITERATIONS = 310000;
const KEY_LENGTH = 32;
const DIGEST = "sha256";

export const hashPassword = async (password) => {
  const salt = randomBytes(16).toString("hex");
  const hash = pbkdf2Sync(password, Buffer.from(salt, "hex"), ITERATIONS, KEY_LENGTH, DIGEST).toString("hex");
  return `${salt}:${hash}`;
};

export const comparePassword = async (password, storedPassword) => {
  if (!storedPassword?.includes(":")) {
    return false;
  }

  const [salt, originalHash] = storedPassword.split(":");
  const derivedHash = pbkdf2Sync(password, Buffer.from(salt, "hex"), ITERATIONS, KEY_LENGTH, DIGEST);
  const storedHash = Buffer.from(originalHash, "hex");

  if (storedHash.length !== derivedHash.length) {
    return false;
  }

  return timingSafeEqual(storedHash, derivedHash);
};
