import { configSeed } from "./config-seed";
import { imageSeed } from "./image-seed";
import { invitationSeed } from "./invitation-seed";
import {paymentSeed} from "./payment-seed";
import {permissionSeed} from "./permission-seed";
import {rolePermissionSeed} from "./role-permission-seed";
import {roleSeed} from "./role-seed";
import {themeSeed} from "./theme-seed";
import { userSeed } from "./user-seed";

async function main() {
  await paymentSeed();
  await themeSeed();
  await roleSeed();
  await permissionSeed();
  await rolePermissionSeed();
  await userSeed();
  await invitationSeed();
  await imageSeed();
  await configSeed();
}

main();