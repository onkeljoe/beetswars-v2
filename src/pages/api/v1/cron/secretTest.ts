import type { NextApiRequest, NextApiResponse } from "next";
import { insertCronLog } from "utils/database/cronLog.db";

// TEST BRANCH ONLY: checks that CRON_SECRET arrives as "Authorization: Bearer <secret>"
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") return res.status(501).send("not implemented");

  const secret = process.env.CRON_SECRET;
  if (!secret) return res.status(503).send("CRON_SECRET is not set in this environment");
  if (req.headers.authorization !== `Bearer ${secret}`) return res.status(401).send("unauthorized");

  const now = Date.now();
  const logged = await insertCronLog({
    timestamp: Math.floor(now / 1000),
    jobName: "secretTest",
    dateReadable: new Date(now).toUTCString(),
  });
  res.send(`authorized, cron log written: ${logged}`);
}
