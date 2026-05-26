import { useState, useReducer } from 'react';
import { mockDb } from '../../lib/mockDb';
import Button from '../shared/Button';

const INGREDIENT_UNITS = ['kg', 'g', 'litres', 'pieces', 'bottles', 'tins'];

export default function RecipeCosting() {
  const [recipes, setRecipes] = useState(() => {
    const saved = localStorage.getItem('musasa-recipes');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'Grilled Chicken with Rice', portions: 4, ingredients: [{ item: 'Chicken Breasts', qty: 2, unit: 'kg' }, { item: 'Rice', qty: 1, unit: 'kg' }, { item: 'Cooking Oil', qty: 0.2, unit: 'litres' }] },
      { id: 2, name: 'Sadza with Beef Stew', portions: 6, ingredients: [{ item: 'Chicken Breasts', qty: 1.5, unit: 'kg' }, { item: 'Rice', qty: 2, unit: 'kg' }, { item: 'Cooking Oil', qty: 0.3, unit: 'litres' }] }
    ];
  });
  const [, forceUpdate] = useReducer(x => x + 1, 0);
  const [editing, setEditing] = useState(null);
  const [newRecipe, setNewRecipe] = useState('');

  function saveRecipes(updated) {
    setRecipes(updated);
    localStorage.setItem('musasa-recipes', JSON.stringify(updated));
    forceUpdate();
  }

  function addRecipe() {
    if (!newRecipe.trim()) return;
    const recipe = {
      id: Date.now(),
      name: newRecipe.trim(),
      portions: 4,
      ingredients: [{ item: '', qty: 0, unit: 'kg' }]
    };
    saveRecipes([...recipes, recipe]);
    setNewRecipe('');
    setEditing(recipe.id);
  }

  function deleteRecipe(id) {
    if (!confirm('Delete this recipe?')) return;
    saveRecipes(recipes.filter(r => r.id !== id));
  }

  function updateRecipe(id, field, value) {
    const updated = recipes.map(r => r.id === id ? { ...r, [field]: value } : r);
    saveRecipes(updated);
  }

  function addIngredient(recipeId) {
    const updated = recipes.map(r => r.id === recipeId ? { ...r, ingredients: [...r.ingredients, { item: '', qty: 0, unit: 'kg' }] } : r);
    saveRecipes(updated);
  }

  function updateIngredient(recipeId, idx, field, value) {
    const updated = recipes.map(r => {
      if (r.id !== recipeId) return r;
      const ingredients = [...r.ingredients];
      ingredients[idx] = { ...ingredients[idx], [field]: value };
      return { ...r, ingredients };
    });
    saveRecipes(updated);
  }

  function removeIngredient(recipeId, idx) {
    const updated = recipes.map(r => {
      if (r.id !== recipeId) return r;
      const ingredients = r.ingredients.filter((_, i) => i !== idx);
      return { ...r, ingredients };
    });
    saveRecipes(updated);
  }

  function getItemCost(itemName) {
    const stock = mockDb.findWhere('stock_items', s => s.name.toLowerCase() === itemName.toLowerCase());
    return stock.length > 0 ? stock[0].currentCount : 0;
  }

  return (
    <section className="screen">
      <h2>Recipe Costing</h2>
      <p style={{ fontSize: '.78rem', color: '#5a6c5f', marginBottom: 12 }}>Calculate cost per portion based on stock item prices.</p>

      <div style={{ display: 'flex', gap: 6, marginBottom: 12 }}>
        <input className="input-field" style={{ flex: 1 }} placeholder="New recipe name..." value={newRecipe} onChange={e => setNewRecipe(e.target.value)} />
        <Button size="sm" variant="primary" onClick={addRecipe}>Add</Button>
      </div>

      {recipes.map(r => (
        <div key={r.id} style={{ border: '1px solid var(--mh-border)', borderRadius: 10, padding: 10, marginBottom: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            {editing === r.id ? (
              <input className="input-field" style={{ width: 200 }} value={r.name} onChange={e => updateRecipe(r.id, 'name', e.target.value)} autoFocus />
            ) : (
              <strong style={{ fontSize: '.85rem' }}>{r.name}</strong>
            )}
            <div style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
              <span style={{ fontSize: '.72rem', color: '#5a6c5f' }}>Portions:</span>
              <input className="input-field" style={{ width: 50 }} type="number" min={1} value={r.portions} onChange={e => updateRecipe(r.id, 'portions', Math.max(1, Number(e.target.value)))} />
              <Button size="sm" variant="ghost" onClick={() => setEditing(editing === r.id ? null : r.id)}>{editing === r.id ? 'Done' : 'Edit'}</Button>
              <Button size="sm" variant="danger" onClick={() => deleteRecipe(r.id)}>×</Button>
            </div>
          </div>

          <div style={{ fontSize: '.78rem' }}>
            {r.ingredients.map((ing, idx) => (
              <div key={idx} style={{ display: 'flex', gap: 4, alignItems: 'center', padding: '2px 0' }}>
                <input className="input-field" style={{ width: 130 }} value={ing.item} onChange={e => updateIngredient(r.id, idx, 'item', e.target.value)} placeholder="Ingredient" />
                <input className="input-field" style={{ width: 60 }} type="number" step="0.1" min={0} value={ing.qty} onChange={e => updateIngredient(r.id, idx, 'qty', Number(e.target.value))} />
                <select className="input-field" style={{ width: 80 }} value={ing.unit} onChange={e => updateIngredient(r.id, idx, 'unit', e.target.value)}>
                  {INGREDIENT_UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
                <span style={{ color: '#5a6c5f', fontSize: '.72rem' }}>Stock: {getItemCost(ing.item)}</span>
                <Button size="sm" variant="ghost" onClick={() => removeIngredient(r.id, idx)} disabled={r.ingredients.length <= 1}>×</Button>
              </div>
            ))}
            <Button size="sm" variant="ghost" onClick={() => addIngredient(r.id)} style={{ marginTop: 4 }}>+ Add Ingredient</Button>
          </div>
        </div>
      ))}
    </section>
  );
}
