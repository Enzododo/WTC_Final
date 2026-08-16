import { useEffect, useState } from "react";
import {
  getTransactions,
  createTransaction,
  updateTransaction,
  deleteTransaction,
} from "../services/transactionService";
import { getCategories } from "../services/categoryService";
import { IconPlus, IconPencil, IconTrash, IconLedgerEmpty } from "../components/Icons";

const emptyForm = {
  transactionId: null,
  type: "EXPENSE",
  categoryId: "",
  amount: "",
  transactionDate: "",
  description: "",
};

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState([]);
  const [categories, setCategories] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    // Categories are loaded from the database each time so the dropdown
    // always reflects whatever categories exist right now.
    const [txs, cats] = await Promise.all([getTransactions(), getCategories()]);
    setTransactions(txs);
    setCategories(cats);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Switching Income <-> Expense clears the picked category, since a category
  // chosen under the old type won't be valid (or relevant) under the new one.
  const handleTypeChange = (e) => setForm({ ...form, type: e.target.value, categoryId: "" });

  const categoriesForType = categories.filter((c) => c.type === form.type);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      categoryId: Number(form.categoryId),
      amount: Number(form.amount),
      transactionDate: form.transactionDate,
      description: form.description,
    };

    if (form.transactionId) {
      await updateTransaction(form.transactionId, payload);
    } else {
      await createTransaction(payload);
    }
    setForm(emptyForm);
    loadData();
  };

  const handleEdit = (t) =>
    setForm({
      transactionId: t.transactionId,
      type: t.categoryType,
      categoryId: t.categoryId,
      amount: t.amount,
      transactionDate: t.transactionDate,
      description: t.description || "",
    });

  const handleDelete = async (id) => {
    await deleteTransaction(id);
    loadData();
  };

  if (loading) return <div className="loading-state">Loading transactions…</div>;

  return (
    <div className="page">
      <p className="page-eyebrow">Ledger</p>
      <h1>Transactions</h1>
      <p className="page-intro">Log money in or out and keep every entry categorized.</p>

      <div className="form-card">
        <p className="form-card-title">{form.transactionId ? "Edit entry" : "New entry"}</p>
        <form onSubmit={handleSubmit} className="inline-form">
          <div className="field">
            <label htmlFor="type">Type</label>
            <select id="type" name="type" value={form.type} onChange={handleTypeChange}>
              <option value="EXPENSE">Expense</option>
              <option value="INCOME">Income</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="categoryId">Category</label>
            <select id="categoryId" name="categoryId" value={form.categoryId} onChange={handleChange} required>
              <option value="">Select category</option>
              {categoriesForType.map((c) => (
                <option key={c.categoryId} value={c.categoryId}>
                  {c.categoryName}
                </option>
              ))}
            </select>
            {categoriesForType.length === 0 && (
              <span className="field-hint">
                No {form.type === "INCOME" ? "income" : "expense"} categories yet — add one in the database.
              </span>
            )}
          </div>
          <div className="field">
            <label htmlFor="amount">Amount</label>
            <input
              id="amount"
              type="number"
              step="0.01"
              name="amount"
              placeholder="0.00"
              value={form.amount}
              onChange={handleChange}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="transactionDate">Date</label>
            <input
              id="transactionDate"
              type="date"
              name="transactionDate"
              value={form.transactionDate}
              onChange={handleChange}
              required
            />
          </div>
          <div className="field">
            <label htmlFor="description">Description</label>
            <input
              id="description"
              type="text"
              name="description"
              placeholder="Optional note"
              value={form.description}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="btn btn-primary">
            <IconPlus />
            {form.transactionId ? "Update" : "Add entry"}
          </button>
          {form.transactionId && (
            <button type="button" className="btn btn-ghost" onClick={() => setForm(emptyForm)}>
              Cancel
            </button>
          )}
        </form>
      </div>

      {transactions.length === 0 ? (
        <div className="empty-state">
          <IconLedgerEmpty />
          <h3>No transactions logged</h3>
          <p>Use the form above to record your first income or expense entry.</p>
        </div>
      ) : (
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((t) => (
              <tr key={t.transactionId}>
                <td>{t.transactionDate}</td>
                <td>{t.categoryName}</td>
                <td>{t.description}</td>
                <td className={t.categoryType === "EXPENSE" ? "expense" : "income"}>
                  {t.categoryType === "EXPENSE" ? "−" : "+"}${Number(t.amount).toFixed(2)}
                </td>
                <td>
                  <div className="row-actions">
                    <button className="icon-btn" onClick={() => handleEdit(t)} title="Edit">
                      <IconPencil />
                    </button>
                    <button
                      className="icon-btn danger"
                      onClick={() => handleDelete(t.transactionId)}
                      title="Delete"
                    >
                      <IconTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
