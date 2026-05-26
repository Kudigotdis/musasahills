import { useLocation } from 'react-router-dom';

export default function HomePage() {
  const location = useLocation();
  const deniedFrom = location.state?.deniedFrom;

  return (
    <section className="screen">
      <h2>Welcome</h2>
      <p>Use module tabs to build each loop state. Wireframe controller remains available for reference.</p>
      {deniedFrom ? <p>Access restricted for your current role: {deniedFrom}</p> : null}
      <p><a className="inline-link" href="/index-wireframe-controller.html">Open Wireframe Controller</a></p>
    </section>
  );
}
