import type { CustomerRecord } from "@/db/types";
import { upsertCustomerInDb } from "@/modules/customers/customer.repo";

const makeId = (prefix: string) => `${prefix}_${Math.random().toString(36).slice(2, 10)}`;

export const upsertCustomer = async (phoneE164: string, name: string): Promise<CustomerRecord> => {
  const now = new Date().toISOString();
  const customer: CustomerRecord = {
    id: makeId("cus"),
    phoneE164,
    name,
    createdAt: now,
    updatedAt: now,
    lastOrderAt: null
  };

  return upsertCustomerInDb(customer);
};
