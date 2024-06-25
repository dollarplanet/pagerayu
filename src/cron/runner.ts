import cronUpdatePaidExpired from "@/cron/cron-update-paid-expired";
import {CronJob} from "cron";

CronJob.from({
  cronTime: "0 * * * * *",
  timeZone: "Asia/Jakarta",
  onTick: cronUpdatePaidExpired,
  start: true,
});
