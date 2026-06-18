import { query } from "@/db/client";
import type { CustomerRecord } from "@/db/types";

type CustomerRow = {
  id: string;
  phone_e164: string;
  name: string;
  created_at: string;
  updated_at: string;
  last_order_at: string | null;
};

const toCustomerRecord = (row: CustomerRow): CustomerRecord => ({
  id: row.id,
  phoneE164: row.phone_e164,
  name: row.name,
  createdAt: row.created_at,
  updatedAt: row.updated_at,
  lastOrderAt: row.last_order_at
});

export const upsertCustomerInDb = async (customer: CustomerRecord) => {
  const result = await query<CustomerRow>(
    `
    INSERT INTO customers (id, phone_e164, name, created_at, updated_at, last_order_at)
    VALUES ($1,$2,$3,$4::timestamptz,$5::timestamptz,$6::timestamptz)
    ON CONFLICT (phone_e164) DO UPDATE SET
      name = EXCLUDED.name,
      updated_at = EXCLUDED.updated_at
    RETURNING *
    `,
    [
      customer.id,
      customer.phoneE164,
      customer.name,
      customer.createdAt,
      customer.updatedAt,
      customer.lastOrderAt
    ]
  );

  return toCustomerRecord(result.rows[0]);
};
