const pool = require('../db');

async function getTransactionsForAccount(req, res) {
  try {
    const { accountId } = req.params;
    const [rows] = await pool.query(`SELECT * FROM transactions WHERE account_id = ? ORDER BY created_at DESC`, [accountId]);
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
}

async function createTransaction(req, res) {
  try {
    const { account_id, type, amount, description } = req.body;
    if (!account_id || !type || !amount) return res.status(400).json({ error: 'account_id, type, amount required' });

    // transaction should atomically update account balance + insert row
    const conn = await pool.getConnection();
    try {
      await conn.beginTransaction();

      const [[account]] = await conn.query(`SELECT * FROM accounts WHERE id = ? FOR UPDATE`, [account_id]);
      if (!account) {
        await conn.rollback();
        return res.status(404).json({ error: 'Account not found' });
      }

      let newBalance = Number(account.balance);
      const amt = Number(amount);
      if (type === 'credit') {
        newBalance += amt;
      } else if (type === 'debit') {
        if (newBalance < amt) {
          await conn.rollback();
          return res.status(400).json({ error: 'Insufficient funds' });
        }
        newBalance -= amt;
      } else {
        await conn.rollback();
        return res.status(400).json({ error: 'Invalid type' });
      }

      await conn.query(`UPDATE accounts SET balance = ? WHERE id = ?`, [newBalance.toFixed(2), account_id]);
      const [ins] = await conn.query(
        `INSERT INTO transactions (account_id, type, amount, description) VALUES (?, ?, ?, ?)`,
        [account_id, type, amt, description || null]
      );
      await conn.commit();

      const [[tx]] = await pool.query(`SELECT * FROM transactions WHERE id = ?`, [ins.insertId]);
      res.status(201).json({ transaction: tx, newBalance });
    } catch (e) {
      await conn.rollback();
      throw e;
    } finally {
      conn.release();
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
}

module.exports = {
  getTransactionsForAccount,
  createTransaction
};
