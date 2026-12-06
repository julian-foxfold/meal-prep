export type Unit = 'g' | 'ml' | 'tsp' | 'tbsp' | 'clove' | 'bunch' | 'head' | ''
export type Cat = 'Veg' | 'Dairy' | 'Meat' | 'Carbs' | 'Other'
export interface Ing { item: string; cat: Cat; q: number; u: Unit }
export interface Day {
  dish: string
  cuisine: string
  taste: string
  plate: string
  kcal: number
  pro: number
  ing: Ing[]
  steps: string[]
  why: string
}

export const CATS: Cat[] = ['Veg', 'Dairy', 'Meat', 'Carbs', 'Other']
const RICE = 'White rice (jasmine or basmati)'
const I = (item: string, cat: Cat, q: number, u: Unit = ''): Ing => ({ item, cat, q, u })

/* Every dish is low-oxalate. The base numbers are for one 1,750-calorie day. */
export const DAYS: Day[] = [
  {
    dish: 'Mexican beef burrito bowl', cuisine: 'Mexican', taste: 'Smoky, spicy, limey',
    plate: 'Seasoned beef, cilantro-lime rice, cabbage slaw, fresh salsa, yogurt "sour cream", cheddar', kcal: 1680, pro: 135,
    ing: [I('93/7 lean ground beef', 'Meat', 420, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Cabbage', 'Veg', 300, 'g'), I('Tomatoes', 'Veg', 1), I('Yellow onion', 'Veg', .5), I('Jalapeño', 'Veg', 1), I('Limes', 'Veg', 2), I('Cilantro', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 2, 'clove'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Cheddar', 'Dairy', 30, 'g'), I('Chili powder', 'Other', 2, 'tsp'), I('Cumin', 'Other', 1, 'tsp'), I('Smoked paprika', 'Other', 1, 'tsp')],
    steps: ['Brown the beef with the chili powder, cumin, paprika and garlic. Finish with a squeeze of lime.', 'Cook the rice, then stir through lime juice and chopped cilantro.', 'Toss the shredded cabbage with lime and a pinch of salt for a crunchy slaw.', 'Chop the tomato, onion and jalapeño into a quick salsa. Serve with yogurt and cheddar on top.'],
    why: 'Lime and fresh salsa cut through the beef, and cool yogurt balances the chili heat.',
  },
  {
    dish: 'Korean gochujang chicken', cuisine: 'Korean', taste: 'Sweet-spicy, garlicky, charred',
    plate: 'Glazed chicken thighs, rice, garlic bok choy, quick cucumber pickle', kcal: 1550, pro: 130,
    ing: [I('Chicken thighs, boneless skinless', 'Meat', 450, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Bok choy', 'Veg', 300, 'g'), I('Cucumbers', 'Veg', 1), I('Green onions', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 4, 'clove'), I('Ginger', 'Veg', 15, 'g'), I('Blueberries', 'Veg', 100, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Gochujang', 'Other', 1, 'tbsp'), I('Low-sodium soy sauce', 'Other', 1, 'tbsp'), I('Rice vinegar', 'Other', 2, 'tbsp'), I('Honey', 'Other', 1, 'tsp')],
    steps: ['Mix the gochujang, soy sauce, 1 tbsp rice vinegar, honey, 3 garlic cloves and the grated ginger. Marinate the thighs for 15 minutes or more.', 'Pan-sear or broil the thighs until charred at the edges.', 'Stir-fry the bok choy with the last garlic clove.', 'Thinly slice the cucumber and toss with the rest of the rice vinegar and a pinch of chili flakes. Yogurt and blueberries are your snack.'],
    why: 'Gochujang caramelises on fatty thighs, and the sharp pickle resets your palate between bites.',
  },
  {
    dish: 'Indian chicken tikka', cuisine: 'Indian', taste: 'Warm-spiced, creamy tomato',
    plate: 'Charred chicken in tikka sauce, basmati rice, cumin-roasted cauliflower, cucumber raita', kcal: 1630, pro: 135,
    ing: [I('Chicken breast, skinless', 'Meat', 400, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Cauliflower', 'Veg', 300, 'g'), I('Cucumbers', 'Veg', .5), I('Lemons', 'Veg', 1), I('Mint', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 3, 'clove'), I('Ginger', 'Veg', 15, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Canned crushed tomatoes', 'Other', 200, 'g'), I('Light coconut milk', 'Other', 100, 'ml'), I('Olive oil', 'Other', 1, 'tbsp'), I('Garam masala', 'Other', 3, 'tsp'), I('Cumin', 'Other', 2, 'tsp'), I('Chili powder', 'Other', .5, 'tsp')],
    steps: ['Marinate the chicken chunks in 150 g yogurt with 2 tsp garam masala, the chili, garlic, ginger and lemon.', 'Sear or broil until charred.', 'Simmer the tomatoes and coconut milk with the last garam masala, then add the chicken.', 'Roast the cauliflower with oil and cumin at 220°C (425°F) until golden. Mix grated cucumber and mint into the remaining yogurt for raita.'],
    why: 'The yogurt marinade keeps lean breast juicy. Go easy on turmeric if you add any.',
  },
  {
    dish: 'Thai pork larb', cuisine: 'Thai', taste: 'Sour, salty, herby, fresh',
    plate: 'Lime-chili pork with mint and cilantro in lettuce cups, jasmine rice, cucumber', kcal: 1730, pro: 130,
    ing: [I('Lean ground pork', 'Meat', 400, 'g'), I(RICE, 'Carbs', 190, 'g'), I('Romaine lettuce', 'Veg', 1, 'head'), I('Cucumbers', 'Veg', 1), I('Shallots', 'Veg', 2), I('Limes', 'Veg', 2), I('Mint', 'Veg', .5, 'bunch'), I('Cilantro', 'Veg', .5, 'bunch'), I('Blueberries', 'Veg', 100, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('1% milk', 'Dairy', 250, 'ml'), I('Fish sauce', 'Other', 2, 'tsp')],
    steps: ['Toast 15 g of the dry rice in a dry pan until golden, then crush it into a coarse powder. Cook the rest of the rice.', 'Cook the pork in a dry pan until no longer pink.', 'Off the heat, toss with lime juice, fish sauce, chili flakes, sliced shallots, the herbs and the toasted rice.', 'Spoon into lettuce cups with cucumber on the side. Yogurt, blueberries and milk are your snacks.'],
    why: 'Lime, fish sauce and fresh herbs make rich pork taste light, and toasted rice adds crunch without nuts.',
  },
  {
    dish: 'Middle Eastern beef kofta', cuisine: 'Middle Eastern', taste: 'Tangy, garlicky, herby',
    plate: 'Spiced beef kofta, rice, chopped salad with sumac, garlic-yogurt sauce', kcal: 1570, pro: 130,
    ing: [I('93/7 lean ground beef', 'Meat', 420, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Tomatoes', 'Veg', 2), I('Cucumbers', 'Veg', 1), I('Romaine lettuce', 'Veg', .5, 'head'), I('Red onion', 'Veg', .5), I('Yellow onion', 'Veg', .5), I('Lemons', 'Veg', 2), I('Mint', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 4, 'clove'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Olive oil', 'Other', 1, 'tsp'), I('Cumin', 'Other', 1, 'tsp'), I('Coriander', 'Other', 1, 'tsp'), I('Sumac', 'Other', 1, 'tsp')],
    steps: ['Mix the beef with grated yellow onion, 3 garlic cloves, cumin, coriander and chopped mint. Shape into small logs.', 'Grill or pan-fry the kofta until browned.', 'Chop the tomatoes, cucumber, romaine and red onion. Dress with lemon, olive oil and sumac.', 'Stir the last garlic clove, grated, plus lemon and mint into the yogurt for the sauce.'],
    why: 'Sumac and lemon brighten the spiced beef, and garlic yogurt ties it together.',
  },
]

/* amounts: metric first, then imperial, but only for a weight or a volume */
const r = (x: number, s: number) => Math.round(x / s) * s
const nice = (x: number) => (Math.round(x * 2) / 2).toString().replace('.5', '½').replace(/^0½/, '½')

export function metric(q: number, u: Unit, shop = false): string {
  if (u === 'g') return q >= 1000 ? (q / 1000).toFixed(2) + ' kg' : r(q, shop ? 10 : 5) + ' g'
  if (u === 'ml') return q >= 1000 ? (q / 1000).toFixed(2) + ' L' : r(q, 10) + ' ml'
  if (u === 'tsp') return q >= 3 ? nice(q / 3) + ' tbsp' : nice(q) + ' tsp'
  if (u === 'tbsp') return nice(q) + ' tbsp'
  if (u === 'clove') {
    const n = Math.ceil(q - .05)
    return shop ? n + ' cloves, ' + Math.max(1, Math.ceil(n / 10)) + ' bulb' + (n > 10 ? 's' : '') : n + ' cloves'
  }
  const n = shop ? Math.ceil(q - .05) : q
  const v = shop ? String(n) : nice(n)
  if (u === 'bunch') return v + (n > 1 ? ' bunches' : ' bunch')
  if (u === 'head') return v + (n > 1 ? ' heads' : ' head')
  return v
}
export function imperial(q: number, u: Unit, shop = false): string {
  if (u === 'g') { const oz = q / 28.35; return oz >= 16 ? (q / 453.6).toFixed(2) + ' lb' : nice(oz) + ' oz' }
  if (u === 'ml') { const fl = q / 29.57; return fl >= 8 ? nice(q / 236.6) + ' cup' + (q > 300 ? 's' : '') : nice(fl) + ' fl oz' }
  return metric(q, u, shop)
}
export const amount = (q: number, u: Unit, shop = false) =>
  metric(q, u, shop) + (u === 'g' || u === 'ml' ? ' / ' + imperial(q, u, shop) : '')

/* the whole week's shopping, scaled, grouped by category in store order */
export interface ShopRow { item: string; cat: Cat; u: Unit; q: number }
export function shopRows(factor: (d: Day) => number): { cat: Cat; rows: ShopRow[] }[] {
  const agg: Record<string, ShopRow> = {}
  for (const d of DAYS) {
    const f = factor(d)
    for (const x of d.ing) (agg[x.item] ||= { item: x.item, cat: x.cat, u: x.u, q: 0 }).q += x.q * f
  }
  return CATS.map(cat => ({ cat, rows: Object.values(agg).filter(a => a.cat === cat) }))
}
export const listText = (groups: { cat: Cat; rows: ShopRow[] }[]) =>
  groups.map(g => g.cat.toUpperCase() + '\n' + g.rows.map(a => '- ' + a.item + ': ' + amount(a.q, a.u, true)).join('\n')).join('\n\n')
