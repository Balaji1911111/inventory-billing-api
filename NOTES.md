# Inventory & Billing: Notes

## Day 1
- Set up a Node.js + Express project with npm and nodemon.
- `initDb.js` creates the database and tables when the server starts, using `CREATE ... IF NOT EXISTS`, so running it twice is safe.
- Got the error `PUBLIC_KEY_RETRIEVAL_NOT_ALLOWED`: MySQL 8 logs in with caching_sha2_password and mysql2 blocks fetching its public key over a non-TLS connection. I set `allowPublicKeyRetrieval: true` because MySQL runs on my own machine. In production I would use TLS instead.
- `sale_items` stores `unit_price`, so old invoices keep the price the customer actually paid, even if the product price changes later.
- Table creation order matters: a foreign key needs its target table to exist first.