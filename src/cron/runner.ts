import {CronJob} from "cron";
import deleteInvitationCron from "./delete-invitation-cron";

CronJob.from({
  cronTime: "0 * * * * *",
  timeZone: "Asia/Jakarta",
  onTick: deleteInvitationCron,
  start: true,
});
