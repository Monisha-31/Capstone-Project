import { Link } from 'react-router-dom';

export default function MedicineCard({ medicine: m, label, onTaken, onDelete }) {
  return (
    <article className={label.replace(' ', '-')}>
      <div>
        <strong>{m.time} {m.name}</strong> <span>{label}</span>
        <p>{m.dosage}, {m.date.slice(0, 10)} {m.notes && `(${m.notes})`}</p>
      </div>
      {m.status !== 'Taken' && <button onClick={onTaken}>Mark as taken</button>}
      <Link to={`/edit/${m._id}`}>Edit</Link>
      <button onClick={onDelete}>Delete</button>
    </article>
  );
}
