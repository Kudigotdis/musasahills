import { Link } from 'react-router-dom';
import { getStateLabel } from '../../data/appMap';

export default function StateGrid({ title, note, states, basePath }) {
  return (
    <section className="screen">
      <h2>{title}</h2>
      <p>{note}</p>
      <div className="state-grid">
        {states.map((state) => (
          <Link key={state} className="state-chip" to={`${basePath}/${state.toLowerCase()}`}>
            <strong>{state}</strong>
            <span>{getStateLabel(state)}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
