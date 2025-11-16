const pool = require('../db');
const { v4: uuidv4 } = require('uuid');

async function getAllAccounts(req, res) {
  try {
    const [rows] = await pool.query(
      `SELECT a.*, u.name as owner_name, u.email as owner_email FROM accounts a JOIN users u ON a.user_id = u.id`
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
}

async function getAccountById(req, res) {
  try {
    const { id } = req.params;
    const [[row]] = await pool.query(
      `SELECT a.*, u.name as owner_name FROM accounts a JOIN users u ON a.user_id = u.id WHERE a.id = ?`,
      [id]
    );
    if (!row) return res.status(404).json({ error: 'Account not found' });
    res.json(row);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
}

async function createAccount(req, res) {
  try {
    const { user_id, initial_balance = 0, type = 'checking' } = req.body;
    if (!user_id) return res.status(400).json({ error: 'user_id required' });

    // generate account number
    const account_number = 'ACCT-' + Math.floor(1000000 + Math.random() * 8999999);

    const [result] = await pool.query(
      `INSERT INTO accounts (user_id, account_number, balance, type) VALUES (?, ?, ?, ?)`,
      [user_id, account_number, initial_balance, type]
    );
    const accountId = result.insertId;
    const [[account]] = await pool.query(`SELECT * FROM accounts WHERE id = ?`, [accountId]);
    res.status(201).json(account);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
}

async function updateAccount(req, res) {
  try {
    const { id } = req.params;
    const { type } = req.body;
    const [result] = await pool.query(`UPDATE accounts SET type = ? WHERE id = ?`, [type, id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    const [[acc]] = await pool.query(`SELECT * FROM accounts WHERE id = ?`, [id]);
    res.json(acc);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
}

async function deleteAccount(req, res) {
  try {
    const { id } = req.params;
    const [result] = await pool.query(`DELETE FROM accounts WHERE id = ?`, [id]);
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Not found' });
    res.json({ message: 'Account deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'DB error' });
  }
}

module.exports = {
  getAllAccounts,
  getAccountById,
  createAccount,
  updateAccount,
  deleteAccount
};
