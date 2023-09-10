import {initializeApp} from "firebase-admin/app";
import {addAdminOnCall} from "./callables/add_admin_on_call";
import {deleteAdminOnCall} from "./callables/delete_admin_on_call";
import {addSellerOnCall} from "./callables/add_seller_on_call";
import {deleteSellerOnCall} from "./callables/delete_seller_on_call";
import {createInvitaionOnCall} from "./callables/create_invitation_on_call";
initializeApp();

export const addAdmin = addAdminOnCall;
export const deleteAdmin = deleteAdminOnCall;
export const addSeller = addSellerOnCall;
export const deleteSeller = deleteSellerOnCall;
export const createInvitation = createInvitaionOnCall;
