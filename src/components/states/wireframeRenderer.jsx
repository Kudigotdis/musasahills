const wireframeCss = `
  .wf * { box-sizing: border-box; margin: 0; padding: 0; }
  .wf { --color-background-primary: #ffffff; --color-background-secondary: rgba(233, 233, 233, 0.25); --color-background-tertiary: rgba(233, 233, 233, 0.25); --color-background-info: rgba(182, 150, 77, 0.15); --color-background-success: rgba(42, 93, 58, 0.15); --color-background-warning: rgba(182, 150, 77, 0.2); --color-background-danger: rgba(141, 39, 39, 0.12); --color-text-primary: #123524; --color-text-secondary: #2a5d3a; --color-text-tertiary: #6f7e74; --color-text-info: #b6964d; --color-text-success: #2a5d3a; --color-text-warning: #886b2f; --color-text-danger: #8d2727; --color-border-secondary: rgba(42, 93, 58, 0.25); --color-border-tertiary: rgba(42, 93, 58, 0.15); }
  .wf .grid { display: grid; grid-template-columns: 1fr; gap: 12px; }
  .wf .lbl { font-size: 9px; font-weight: 500; color: var(--color-text-secondary); margin-bottom: 6px; }
  .wf .phone { width: 100%; background: var(--color-background-secondary); border-radius: 18px; border: 1.5px solid var(--color-border-secondary); overflow: hidden; }
  .wf .ps { background: var(--color-background-tertiary); font-size: 8px; color: var(--color-text-tertiary); padding: 4px 8px; display: flex; justify-content: space-between; border-bottom: 0.5px solid var(--color-border-tertiary); }
  .wf .ph { background: var(--color-background-primary); border-bottom: 0.5px solid var(--color-border-tertiary); padding: 6px 8px; height: 50px; display: flex; align-items: center; justify-content: space-between; }
  .wf .pht { font-size: 9px; font-weight: 500; }
  .wf .pc { min-height: 220px; background: var(--color-background-primary); padding: 6px; font-size: 9px; line-height: 1.5; }
  .wf .pn { background: var(--color-background-secondary); border-top: 0.5px solid var(--color-border-tertiary); padding: 4px 0 6px; display: flex; justify-content: space-around; }
  .wf .pni { display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 7.5px; color: var(--color-text-secondary); }
  .wf .pni.a { color: var(--color-text-info); }
  .wf .ni { font-size: 13px; }
  .wf .pr { display: flex; justify-content: space-between; align-items: center; padding: 4px 0; border-bottom: 0.5px solid var(--color-border-tertiary); font-size: 8.5px; }
  .wf .pr:last-child { border-bottom: none; }
  .wf .pl { color: var(--color-text-secondary); }
  .wf .pv { font-weight: 500; }
  .wf .psec { font-size: 7.5px; font-weight: 500; color: var(--color-text-secondary); padding: 4px 0 2px; text-transform: uppercase; letter-spacing: 0.05em; }
  .wf .pb { background: var(--color-background-secondary); border: 0.5px solid var(--color-border-secondary); border-radius: 4px; padding: 3px 6px; font-size: 7.5px; text-align: center; display: block; width: 100%; margin-top: 4px; color: var(--color-text-primary); }
  .wf .pbp { background: var(--color-background-info); color: var(--color-text-info); border-color: transparent; }
  .wf .pbd { background: var(--color-background-danger); color: var(--color-text-danger); border-color: transparent; }
  .wf .pbw { background: var(--color-background-warning); color: var(--color-text-warning); border-color: transparent; }
  .wf .pbs { background: var(--color-background-success); color: var(--color-text-success); border-color: transparent; }
  .wf .pi { background: var(--color-background-secondary); border: 0.5px solid var(--color-border-secondary); border-radius: 4px; padding: 3px 5px; font-size: 8px; width: 100%; margin-top: 3px; color: var(--color-text-primary); }
  .wf .pdiv { border: none; border-top: 0.5px solid var(--color-border-tertiary); margin: 5px 0; }
  .wf .ptot { font-weight: 500; font-size: 9.5px; display: flex; justify-content: space-between; padding: 4px 0 0; }
  .wf .tag { font-size: 7.5px; padding: 1px 5px; border-radius: 8px; font-weight: 500; }
  .wf .tag-g { background: #d1fae5; color: #065f46; }
  .wf .tag-r { background: #fee2e2; color: #991b1b; }
  .wf .tag-b { background: #dbeafe; color: #1e40af; }
  .wf .tag-y { background: #fef3c7; color: #92400e; }
  .wf .ab { border-radius: 5px; padding: 5px 7px; font-size: 8px; margin: 4px 0; }
  .wf .ai { background: var(--color-background-info); color: var(--color-text-info); }
  .wf .aw { background: var(--color-background-warning); color: var(--color-text-warning); }
  .wf .ae { background: var(--color-background-danger); color: var(--color-text-danger); }
  .wf .as { background: var(--color-background-success); color: var(--color-text-success); }
  .wf .card { border: 0.5px solid var(--color-border-tertiary); border-radius: 5px; padding: 5px; margin-bottom: 5px; }
  .wf .sdot { width: 6px; height: 6px; border-radius: 50%; display: inline-block; margin-right: 3px; vertical-align: middle; }
  .wf .dg { background: #22c55e; }
  .wf .da { background: #f59e0b; }
  .wf .chk { width: 9px; height: 9px; border: 0.5px solid var(--color-border-secondary); border-radius: 2px; flex-shrink: 0; background: var(--color-background-secondary); }
  .wf .chkd { background: var(--color-text-info); border-color: var(--color-text-info); }
  .wf .ci { display: flex; align-items: center; gap: 5px; padding: 2px 0; font-size: 8px; }
  .wf .new-badge { font-size: 8px; background: var(--color-background-warning); color: var(--color-text-warning); padding: 2px 7px; border-radius: 10px; font-weight: 500; }
  .wf .sh { font-size: 11px; font-weight: 500; text-transform: uppercase; letter-spacing: 0.08em; color: var(--color-text-secondary); padding: 1.5rem 0 0.5rem; border-bottom: 0.5px solid var(--color-border-tertiary); margin-bottom: 1rem; }
  .wf .sh:first-child { padding-top: 0; }
  .wf .desc { font-size: 11px; color: var(--color-text-secondary); line-height: 1.6; margin-bottom: 1rem; }
`;

export default function WireframeRenderer({ html, label }) {
  return (
    <section className="screen wireframe-viewer">
      <style>{wireframeCss}</style>
      {label && (
        <div style={{ marginBottom: 8, fontSize: '.82rem', color: '#5a6c5f', fontWeight: 600 }}>
          {label}
        </div>
      )}
      <div className="wf" dangerouslySetInnerHTML={{ __html: html }} />
    </section>
  );
}
