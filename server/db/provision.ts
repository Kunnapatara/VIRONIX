import pg from "pg";

/**
 * Automatically creates the target database if it doesn't exist.
 * Connects to the default 'postgres' database to perform the check and creation.
 */
export async function ensureDatabaseExists() {
  const url = process.env.DATABASE_URL;
  if (!url) return;

  try {
    // Handle both standard postgres:// and other formats
    const connectionUrl = url.startsWith('postgres://') || url.startsWith('postgresql://') 
      ? url 
      : `postgres://${url}`;
      
    const parsed = new URL(connectionUrl);
    const targetDb = parsed.pathname.substring(1);
    
    // Create a connection string for the default 'postgres' database
    const systemUrl = new URL(connectionUrl);
    systemUrl.pathname = "/postgres";

    const client = new pg.Client({
      connectionString: systemUrl.toString(),
      connectionTimeoutMillis: 5000,
    });

    console.log(`[DB] verifying existence of database "${targetDb}"...`);
    
    await client.connect();
    
    const res = await client.query(
      "SELECT 1 FROM pg_database WHERE datname = $1",
      [targetDb]
    );

    if (res.rowCount === 0) {
      console.log(`[DB] database "${targetDb}" not found, creating...`);
      // CREATE DATABASE cannot be run in a transaction or with parameters in some drivers
      await client.query(`CREATE DATABASE "${targetDb}"`);
      console.log(`[DB] database "${targetDb}" created automatically`);
    } else {
      console.log(`[DB] database "${targetDb}" already exists`);
    }

    await client.end();
  } catch (err: any) {
    // If we can't even connect to 'postgres', we'll let the main retry loop handle it
    console.error("[DB] provisioning check failed:", err.message);
    throw err;
  }
}