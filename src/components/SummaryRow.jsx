const SummaryRow = ({ label, st, lt, highlight = false }) => (
  <div className={`grid grid-cols-3 text-base ${highlight ? 'font-bold text-white' : 'text-gray-300'}`}>
    <span className="text-white font-medium">{label}</span>
    <span className="text-right">{st}</span>
    <span className="text-right">{lt}</span>
  </div>
);

export default SummaryRow;