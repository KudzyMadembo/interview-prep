import { hashPassword } from "./auth.ts";

const pw = process.argv[2];
if (!pw) {
  console.error("usage: npm run hash-password -- 'your password'");
  process.exit(1);
}
console.log("APP_PASSWORD_HASH=" + hashPassword(pw));
