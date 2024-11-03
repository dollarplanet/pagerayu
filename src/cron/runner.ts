import {CronJob} from "cron";
import {deleteInvitationCron} from "./delete-invitation-cron";

CronJob.from({
  cronTime: process.env.DELETE_CRON!,
  timeZone: "Asia/Jakarta",
  onTick: deleteInvitationCron,
  start: true,
});
