import { useState } from 'react';
import StateGrid from '../components/shell/StateGrid';
import { stateGroups } from '../data/appMap';
import { RecipeCosting, DailyMealCount, SupplierManagement, SparePartsTracker } from '../components/stock';

const SECTIONS = [
  { key: 'recipes', label: 'Recipe Costing', component: RecipeCosting },
  { key: 'meals', label: 'Daily Meal Count', component: DailyMealCount },
  { key: 'suppliers', label: 'Supplier Management', component: SupplierManagement },
  { key: 'spares', label: 'Spare Parts Tracker', component: SparePartsTracker }
];

export default function StockPage() {
  const [activeSection, setActiveSection] = useState(null);

  if (activeSection) {
    const section = SECTIONS.find(s => s.key === activeSection);
    if (section) {
      const Component = section.component;
      return (
        <div>
          <button className="btn btn-sm btn-ghost" style={{ marginBottom: 8 }} onClick={() => setActiveSection(null)}>← Back to Stock</button>
          <Component />
        </div>
      );
    }
  }

  return (
    <div>
      <StateGrid title="Stock" note="Inventory and logistics states" states={stateGroups.stock} basePath="/stock" />

      <div style={{ marginTop: 16 }}>
        <h3 style={{ fontSize: '.82rem', margin: '0 0 8px', color: '#5a6c5f', textTransform: 'uppercase', letterSpacing: '.05em' }}>Additional Tools</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 6 }}>
          {SECTIONS.map(s => (
            <button key={s.key} className="btn btn-md btn-secondary" onClick={() => setActiveSection(s.key)}>
              {s.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
