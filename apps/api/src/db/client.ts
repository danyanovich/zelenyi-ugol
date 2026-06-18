import { Pool, type PoolClient, type QueryResultRow } from "pg";
import { env } from "@/lib/env";

if (!env.databaseUrl) {
  throw new Error("DATABASE_URL is required to run the API with PostgreSQL.");
}

export const pool = new Pool({
  connectionString: env.databaseUrl
});

export const query = <T extends QueryResultRow>(text: string, values?: unknown[]) => {
  return pool.query<T>(text, values);
};

export const withTransaction = async <T>(fn: (client: PoolClient) => Promise<T>) => {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");
    const result = await fn(client);
    await client.query("COMMIT");
    return result;
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
  }
};
