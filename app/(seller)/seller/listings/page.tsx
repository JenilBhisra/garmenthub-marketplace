import { ensureKycApproved } from "@/actions/kyc";
import ListingsClient from "./listings-client";

export default async function Page() {
  await ensureKycApproved();
  return <ListingsClient />;
}
