import React, { useEffect, useState } from 'react';
import { fetchAccounts, deleteAccount } from '../api';
import AccountForm from './AccountForm';

export default function AccountsList() {
  const [accounts, setAccounts] = useState([]);
  const [editing, setEditing] = useState(null);

  async function load() {
    const data = await fetchAccounts();
    setAccounts(data);
  }

  useEffect(() => { load(); }, []);

  async function remove(id) {
    await deleteAccount(id);
    load();
  }

  return (
    <div>
      <h2>Accounts</h2>
      <AccountForm onCreated={load} />
      <table border="1" cellPadding="6" style={{ marginTop: 12 }}>
        <thead>
          <tr><th>ID</th><th>Account#</th><th>Owner</th><th>Balance</th><th>Type</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {accounts.map(acc => (
            <tr key={acc.id}>
              <td>{acc.id}</td>
              <td>{acc.account_number}</td>
              <td>{acc.owner_name}</td>
              <td>{acc.balance}</td>
              <td>{acc.type}</td>
              <td>
                <button onClick={() => setEditing(acc)}>Edit</button>
                <button onClick={() => remove(acc.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {editing && <div style={{ marginTop: 12 }}>
        <h3>Edit account #{editing.id}</h3>
        <AccountForm account={editing} onCreated={() => { setEditing(null); load(); }} />
      </div>}
    </div>
  );
}
