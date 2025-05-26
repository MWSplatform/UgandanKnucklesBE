const { Client } = require('pg');
const dotenv = require('dotenv');

dotenv.config();

async function alter() {
    async function alterTable(client, query) {
        try {
            await client.query(query);
        } catch (e) {
            console.error('Error when altering table:', e);
        }
    }

    client = new Client({
        connectionString: process.env.DB_URI + `/${process.env.DB_NAME}`,
        ssl: true,
    });

    await client.connect();
  
    await client.end();
}

alter();