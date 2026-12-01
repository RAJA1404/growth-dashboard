import "./SummaryCard.css";

function SummaryCard({ title, value, icon }) {
  return (
    <div className="summary-card">
      <div className="summary-card__icon">{icon}</div>
      <div>
        <p className="summary-card__title">{title}</p>
        <h3 className="summary-card__value">{value}</h3>
      </div>
    </div>
  );
}

export default SummaryCard;