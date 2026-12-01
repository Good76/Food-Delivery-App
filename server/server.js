// Local REST API (Express). Restaurants and dish ingredients only.
const express = require('express');
const cors = require('cors');
const os = require('os');
const { categories, restaurants } = require('./data');

const app = express();
app.use(cors());

const summary = ({ dishes, ...r }) => ({ ...r, dishesCount: dishes.length });

app.get('/api/categories', (_req, res) => res.json(categories));

// ?category=pizza  &  ?q=rose
app.get('/api/restaurants', (req, res) => {
  const { category, q } = req.query;
  let list = restaurants;
  if (category && category !== 'all') list = list.filter((r) => r.categories.includes(category));
  if (q) {
    const s = String(q).toLowerCase();
    list = list.filter(
      (r) =>
        r.name.toLowerCase().includes(s) ||
        r.cuisines.some((c) => c.toLowerCase().includes(s)) ||
        r.dishes.some((d) => d.name.toLowerCase().includes(s))
    );
  }
  res.json(list.map(summary));
});

app.get('/api/restaurants/:id', (req, res) => {
  const r = restaurants.find((x) => x.id === req.params.id);
  if (!r) return res.status(404).json({ error: 'Restaurant not found' });
  res.json(r);
});

// Dish with its composition (ingredients)
app.get('/api/dishes/:id', (req, res) => {
  for (const r of restaurants) {
    const dish = r.dishes.find((d) => d.id === req.params.id);
    if (dish) return res.json({ ...dish, restaurantId: r.id, restaurantName: r.name });
  }
  res.status(404).json({ error: 'Dish not found' });
});

app.get('/api/dishes', (req, res) => {
  const s = String(req.query.q || '').toLowerCase();
  const all = restaurants.flatMap((r) => r.dishes.map((d) => ({ ...d, restaurantId: r.id, restaurantName: r.name })));
  res.json(s ? all.filter((d) => d.name.toLowerCase().includes(s)) : all);
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API: http://localhost:${PORT}/api/restaurants`);
  for (const list of Object.values(os.networkInterfaces()))
    for (const n of list || []) if (n.family === 'IPv4' && !n.internal) console.log(`LAN: http://${n.address}:${PORT}`);
});
