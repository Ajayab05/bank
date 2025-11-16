import React, { useState, useEffect } from 'react';
import { createAccount, updateAccount } from '../api';

export default function AccountForm({ account, onCreated }) {
  const [userId, setUserId] = useState(account ? account.user_id : 1);
  const [type, setType] = useState(account ? account.type : 'checking');
  const [initialBalance, setInitialBalance] = useState('');

  useEffect(() => {
    if (account) {
      setUserId(account.user_id);
      setType(account.type);
    }
  }, [account]);

  async function submit(e) {
    e.preventDefault();
    if (account) {
      await updateAccount(account.id, { type });
    } else {
      await createAccount({ user_id: Number(userId), initial_balance: Number(initialBalance || 0), type });
    }
    setInitialBalance('');
    onCreated && onCreated();
  }

  return (
    <form onSubmit={submit} style={{ marginBottom: 12 }}>
      {!account && <>
        <label>User ID: <input value={userId} onChange={e => setUserId(e.target.value)} /></label>
        <label style={{marginLeft:8}}>Initial Balance: <input type="number" value={initialBalance} onChange={e => setInitialBalance(e.target.value)} /></label>
      </>}
      <label style={{marginLeft:8}}>Type:
        <select value={type} onChange={e => setType(e.target.value)}>
          <option value="checking">Checking</option>
          <option value="savings">Savings</option>
        </select>
      </label>
      <button style={{marginLeft:8}} type="submit">{account ? 'Save' : 'Create Account'}</button>
    </form>
  );
}
