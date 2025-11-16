const API_BASE = process.env.REACT_APP_API_BASE || 'http://localhost:4000/api';

export async function fetchAccounts() {
  const r = await fetch(`${API_BASE}/accounts`);
  return r.json();
}

export async function createAccount(payload) {
  const r = await fetch(`${API_BASE}/accounts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return r.json();
}

export async function updateAccount(id, payload) {
  const r = await fetch(`${API_BASE}/accounts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return r.json();
}

export async function deleteAccount(id) {
  const r = await fetch(`${API_BASE}/accounts/${id}`, { method: 'DELETE' });
  return r.json();
}

export async function createTransaction(payload) {
  const r = await fetch(`${API_BASE}/transactions`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  return r.json();
}

export async function getTransactions(accountId) {
  const r = await fetch(`${API_BASE}/transactions/account/${accountId}`);
  return r.json();
}
