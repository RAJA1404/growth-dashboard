import "./TransactionTable.css";

function TransactionTable({ data }) {
  return (
    <section className="table-section">
      <h2 className="table-section__title">Recent Transactions</h2>
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {data.map((t) => (
              <tr key={t.id}>
                <td>{t.id}</td>
                <td>{t.customer}</td>
                <td>{t.product}</td>
                <td>₹{t.amount}</td>
                <td>
                  <span className={`badge badge--${t.status.toLowerCase()}`}>
                    {t.status}
                  </span>
                </td>
                <td>{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default TransactionTable;