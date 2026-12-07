export type Unit = 'g' | 'ml' | 'tsp' | 'tbsp' | 'clove' | 'bunch' | 'head' | ''
export type Cat = 'Veg' | 'Dairy' | 'Meat' | 'Carbs' | 'Other'
export interface Ing { item: string; cat: Cat; q: number; u: Unit }
export interface Day {
  id: string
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

/* Every dish is low-oxalate. The base numbers are for one 1,750-calorie day.
   The first five are the standard week; the rest are the library the swap sheet offers, in fill order. */
export const LIBRARY: Day[] = [
  {
    id: 'mx-burrito', dish: 'Mexican beef burrito bowl', cuisine: 'Mexican', taste: 'Smoky, spicy, limey',
    plate: 'Seasoned beef, cilantro-lime rice, cabbage slaw, fresh salsa, yogurt "sour cream", cheddar', kcal: 1680, pro: 135,
    ing: [I('93/7 lean ground beef', 'Meat', 420, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Cabbage', 'Veg', 300, 'g'), I('Tomatoes', 'Veg', 1), I('Yellow onion', 'Veg', .5), I('Jalapeño', 'Veg', 1), I('Limes', 'Veg', 2), I('Cilantro', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 2, 'clove'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Cheddar', 'Dairy', 30, 'g'), I('Chili powder', 'Other', 2, 'tsp'), I('Cumin', 'Other', 1, 'tsp'), I('Smoked paprika', 'Other', 1, 'tsp')],
    steps: ['Brown the beef with the chili powder, cumin, paprika and garlic. Finish with a squeeze of lime.', 'Cook the rice, then stir through lime juice and chopped cilantro.', 'Toss the shredded cabbage with lime and a pinch of salt for a crunchy slaw.', 'Chop the tomato, onion and jalapeño into a quick salsa. Serve with yogurt and cheddar on top.'],
    why: 'Lime and fresh salsa cut through the beef, and cool yogurt balances the chili heat.',
  },
  {
    id: 'kr-gochujang-chicken', dish: 'Korean gochujang chicken', cuisine: 'Korean', taste: 'Sweet-spicy, garlicky, charred',
    plate: 'Glazed chicken thighs, rice, garlic bok choy, quick cucumber pickle', kcal: 1550, pro: 130,
    ing: [I('Chicken thighs, boneless skinless', 'Meat', 450, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Bok choy', 'Veg', 300, 'g'), I('Cucumbers', 'Veg', 1), I('Green onions', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 4, 'clove'), I('Ginger', 'Veg', 15, 'g'), I('Blueberries', 'Veg', 100, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Gochujang', 'Other', 1, 'tbsp'), I('Low-sodium soy sauce', 'Other', 1, 'tbsp'), I('Rice vinegar', 'Other', 2, 'tbsp'), I('Honey', 'Other', 1, 'tsp')],
    steps: ['Mix the gochujang, soy sauce, 1 tbsp rice vinegar, honey, 3 garlic cloves and the grated ginger. Marinate the thighs for 15 minutes or more.', 'Pan-sear or broil the thighs until charred at the edges.', 'Stir-fry the bok choy with the last garlic clove.', 'Thinly slice the cucumber and toss with the rest of the rice vinegar and a pinch of chili flakes. Yogurt and blueberries are your snack.'],
    why: 'Gochujang caramelises on fatty thighs, and the sharp pickle resets your palate between bites.',
  },
  {
    id: 'in-tikka', dish: 'Indian chicken tikka', cuisine: 'Indian', taste: 'Warm-spiced, creamy tomato',
    plate: 'Charred chicken in tikka sauce, basmati rice, cumin-roasted cauliflower, cucumber raita', kcal: 1630, pro: 135,
    ing: [I('Chicken breast, skinless', 'Meat', 400, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Cauliflower', 'Veg', 300, 'g'), I('Cucumbers', 'Veg', .5), I('Lemons', 'Veg', 1), I('Mint', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 3, 'clove'), I('Ginger', 'Veg', 15, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Canned crushed tomatoes', 'Other', 200, 'g'), I('Light coconut milk', 'Other', 100, 'ml'), I('Olive oil', 'Other', 1, 'tbsp'), I('Garam masala', 'Other', 3, 'tsp'), I('Cumin', 'Other', 2, 'tsp'), I('Chili powder', 'Other', .5, 'tsp')],
    steps: ['Marinate the chicken chunks in 150 g yogurt with 2 tsp garam masala, the chili, garlic, ginger and lemon.', 'Sear or broil until charred.', 'Simmer the tomatoes and coconut milk with the last garam masala, then add the chicken.', 'Roast the cauliflower with oil and cumin at 220°C (425°F) until golden. Mix grated cucumber and mint into the remaining yogurt for raita.'],
    why: 'The yogurt marinade keeps lean breast juicy. Go easy on turmeric if you add any.',
  },
  {
    id: 'th-larb', dish: 'Thai pork larb', cuisine: 'Thai', taste: 'Sour, salty, herby, fresh',
    plate: 'Lime-chili pork with mint and cilantro in lettuce cups, jasmine rice, cucumber', kcal: 1730, pro: 130,
    ing: [I('Lean ground pork', 'Meat', 400, 'g'), I(RICE, 'Carbs', 190, 'g'), I('Romaine lettuce', 'Veg', 1, 'head'), I('Cucumbers', 'Veg', 1), I('Shallots', 'Veg', 2), I('Limes', 'Veg', 2), I('Mint', 'Veg', .5, 'bunch'), I('Cilantro', 'Veg', .5, 'bunch'), I('Blueberries', 'Veg', 100, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('1% milk', 'Dairy', 250, 'ml'), I('Fish sauce', 'Other', 2, 'tsp')],
    steps: ['Toast 15 g of the dry rice in a dry pan until golden, then crush it into a coarse powder. Cook the rest of the rice.', 'Cook the pork in a dry pan until no longer pink.', 'Off the heat, toss with lime juice, fish sauce, chili flakes, sliced shallots, the herbs and the toasted rice.', 'Spoon into lettuce cups with cucumber on the side. Yogurt, blueberries and milk are your snacks.'],
    why: 'Lime, fish sauce and fresh herbs make rich pork taste light, and toasted rice adds crunch without nuts.',
  },
  {
    id: 'me-kofta', dish: 'Middle Eastern beef kofta', cuisine: 'Middle Eastern', taste: 'Tangy, garlicky, herby',
    plate: 'Spiced beef kofta, rice, chopped salad with sumac, garlic-yogurt sauce', kcal: 1570, pro: 130,
    ing: [I('93/7 lean ground beef', 'Meat', 420, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Tomatoes', 'Veg', 2), I('Cucumbers', 'Veg', 1), I('Romaine lettuce', 'Veg', .5, 'head'), I('Red onion', 'Veg', .5), I('Yellow onion', 'Veg', .5), I('Lemons', 'Veg', 2), I('Mint', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 4, 'clove'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Olive oil', 'Other', 1, 'tsp'), I('Cumin', 'Other', 1, 'tsp'), I('Coriander', 'Other', 1, 'tsp'), I('Sumac', 'Other', 1, 'tsp')],
    steps: ['Mix the beef with grated yellow onion, 3 garlic cloves, cumin, coriander and chopped mint. Shape into small logs.', 'Grill or pan-fry the kofta until browned.', 'Chop the tomatoes, cucumber, romaine and red onion. Dress with lemon, olive oil and sumac.', 'Stir the last garlic clove, grated, plus lemon and mint into the yogurt for the sauce.'],
    why: 'Sumac and lemon brighten the spiced beef, and garlic yogurt ties it together.',
  },
  {
    id: 'mx-tinga', dish: 'Mexican chicken tinga bowl', cuisine: 'Mexican', taste: 'Smoky, tangy, gently hot',
    plate: 'Shredded chipotle chicken, rice, cabbage slaw, lime yogurt, cheddar', kcal: 1680, pro: 135,
    ing: [I('Chicken thighs, boneless skinless', 'Meat', 420, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Cabbage', 'Veg', 300, 'g'), I('Yellow onion', 'Veg', 1), I('Limes', 'Veg', 2), I('Cilantro', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 3, 'clove'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Cheddar', 'Dairy', 30, 'g'), I('Canned crushed tomatoes', 'Other', 200, 'g'), I('Chipotle in adobo', 'Other', 1, 'tbsp'), I('Dried oregano', 'Other', 1, 'tsp'), I('Cumin', 'Other', 1, 'tsp'), I('Olive oil', 'Other', 1, 'tsp')],
    steps: ['Simmer the thighs in a covered pan with a splash of water until they shred, about 25 minutes. Pull them apart with two forks.', 'Soften the sliced onion and garlic in the oil, add the tomatoes, chipotle, oregano and cumin, and simmer 10 minutes. Fold in the chicken.', 'Cook the rice. Toss the shredded cabbage with lime, cilantro and a pinch of salt.', 'Stir lime zest into half the yogurt for the crema. Build bowls: rice, chicken, slaw, crema, cheddar.'],
    why: 'Chipotle gives smoke without much heat, and the cold lime slaw keeps every bite fresh.',
  },
  {
    id: 'kr-bulgogi', dish: 'Korean beef bulgogi lettuce wraps', cuisine: 'Korean', taste: 'Sweet-savoury, garlicky, seared',
    plate: 'Pear-marinated beef, rice, romaine cups, cucumber, green onion', kcal: 1650, pro: 134,
    ing: [I('Beef sirloin or flank', 'Meat', 420, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Romaine lettuce', 'Veg', 1, 'head'), I('Cucumbers', 'Veg', 1), I('Green onions', 'Veg', .5, 'bunch'), I('Pear or apple', 'Veg', .5), I('Garlic', 'Veg', 4, 'clove'), I('Ginger', 'Veg', 15, 'g'), I('Blueberries', 'Veg', 100, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Low-sodium soy sauce', 'Other', 1.5, 'tbsp'), I('Honey', 'Other', 2, 'tsp'), I('Olive oil', 'Other', 1, 'tsp')],
    steps: ['Slice the beef very thin across the grain; 20 minutes in the freezer first makes it easy.', 'Grate the pear, garlic and ginger and mix with the soy sauce and honey. Marinate the beef for 30 minutes or more.', 'Sear the beef in a very hot pan in small batches so it browns rather than steams. Cook the rice.', 'Serve in romaine cups with rice, sliced cucumber and green onion. Yogurt and blueberries are your snack.'],
    why: 'Grated pear sweetens and tenderises the beef, and cold lettuce and cucumber give the crunch it lacks.',
  },
  {
    id: 'in-keema', dish: 'Indian lamb keema with cauliflower', cuisine: 'Indian', taste: 'Warm-spiced, rich, minty',
    plate: 'Spiced lamb and cauliflower keema, basmati rice, lemon-mint raita', kcal: 1740, pro: 130,
    ing: [I('Lean ground lamb', 'Meat', 400, 'g'), I(RICE, 'Carbs', 160, 'g'), I('Cauliflower', 'Veg', 300, 'g'), I('Yellow onion', 'Veg', 1), I('Cucumbers', 'Veg', .5), I('Lemons', 'Veg', 1), I('Mint', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 3, 'clove'), I('Ginger', 'Veg', 15, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Canned crushed tomatoes', 'Other', 200, 'g'), I('Garam masala', 'Other', 2, 'tsp'), I('Cumin', 'Other', 1, 'tsp'), I('Coriander', 'Other', 1, 'tsp'), I('Chili powder', 'Other', .5, 'tsp')],
    steps: ['Brown the lamb in a dry pan and pour off the fat. Add the chopped onion, garlic and ginger and cook until soft.', 'Stir in the spices for a minute, then the tomatoes and small cauliflower florets with a splash of water. Cover and simmer until the cauliflower is tender, about 15 minutes.', 'Cook the rice. Finish the keema with lemon juice and half the mint.', 'Grate the cucumber into the yogurt with the rest of the mint for the raita.'],
    why: 'Cauliflower soaks up the spiced lamb juices, and lemon and mint keep the richness in check.',
  },
  {
    id: 'th-krapow', dish: 'Thai pork pad krapow', cuisine: 'Thai', taste: 'Hot, garlicky, basil-fragrant',
    plate: 'Thai basil pork with a fried egg, jasmine rice, cucumber', kcal: 1730, pro: 133,
    ing: [I('Lean ground pork', 'Meat', 400, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Bell peppers', 'Veg', 1), I('Yellow onion', 'Veg', .5), I('Cucumbers', 'Veg', 1), I('Thai basil', 'Veg', 1, 'bunch'), I('Garlic', 'Veg', 4, 'clove'), I('Eggs', 'Dairy', 2), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Fish sauce', 'Other', 2, 'tsp'), I('Low-sodium soy sauce', 'Other', 1, 'tbsp'), I('Honey', 'Other', 1, 'tsp'), I('Olive oil', 'Other', 1, 'tsp')],
    steps: ['Pound or finely chop the garlic with as much fresh chili as you like.', 'Fry the garlic and chili in the oil for 30 seconds, add the pork and brown it hard. Add the sliced pepper and onion.', 'Season with fish sauce, soy sauce and honey, then turn off the heat and fold in the basil leaves until they wilt.', 'Fry the eggs in a hot pan until the edges are crisp. Serve the pork over the rice with an egg on top and cucumber on the side. Yogurt is your snack.'],
    why: 'Holy basil and garlic carry the heat, and a runny yolk adds the richness lean pork lacks.',
  },
  {
    id: 'me-shawarma', dish: 'Middle Eastern chicken shawarma bowl', cuisine: 'Middle Eastern', taste: 'Smoky-spiced, lemony, garlicky',
    plate: 'Spiced chicken thighs, rice, chopped salad, garlic yogurt', kcal: 1570, pro: 130,
    ing: [I('Chicken thighs, boneless skinless', 'Meat', 450, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Tomatoes', 'Veg', 2), I('Cucumbers', 'Veg', 1), I('Romaine lettuce', 'Veg', .5, 'head'), I('Red onion', 'Veg', .5), I('Lemons', 'Veg', 2), I('Mint', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 4, 'clove'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Olive oil', 'Other', 1, 'tbsp'), I('Cumin', 'Other', 2, 'tsp'), I('Coriander', 'Other', 1, 'tsp'), I('Smoked paprika', 'Other', 1, 'tsp'), I('Cinnamon', 'Other', .25, 'tsp')],
    steps: ['Mix the oil, the juice of one lemon, 3 garlic cloves, cumin, coriander, paprika and cinnamon with 50 g of the yogurt. Marinate the thighs for 30 minutes or overnight.', 'Roast at 220°C (425°F) or grill until charred at the edges, then slice.', 'Chop the tomatoes, cucumber, romaine and red onion. Dress with lemon and a little salt. Cook the rice.', 'Grate the last garlic clove into the remaining yogurt with lemon and chopped mint for the sauce.'],
    why: 'Cinnamon and cumin on charred thigh taste of the spit, and garlic yogurt with lemon cools it down.',
  },
  {
    id: 'it-polpette', dish: 'Italian turkey polpette', cuisine: 'Italian', taste: 'Tomato-sweet, herby, savoury',
    plate: 'Turkey meatballs in tomato basil sauce, spaghetti, parmesan, lemon romaine salad', kcal: 1720, pro: 135,
    ing: [I('93/7 lean ground turkey', 'Meat', 450, 'g'), I('White spaghetti', 'Carbs', 125, 'g'), I('Breadcrumbs', 'Carbs', 20, 'g'), I('Yellow onion', 'Veg', 1), I('Romaine lettuce', 'Veg', .5, 'head'), I('Lemons', 'Veg', 1), I('Basil', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 3, 'clove'), I('Eggs', 'Dairy', 1), I('Parmesan', 'Dairy', 20, 'g'), I('1% milk', 'Dairy', 250, 'ml'), I('Canned crushed tomatoes', 'Other', 400, 'g'), I('Dried oregano', 'Other', 1, 'tsp'), I('Olive oil', 'Other', 2, 'tsp')],
    steps: ['Mix the turkey with the egg, breadcrumbs, half the parmesan, 1 garlic clove, the oregano and a pinch of salt. Roll into walnut-sized balls.', 'Brown the meatballs in the oil and set aside. Soften the chopped onion and garlic in the same pan, add the tomatoes and simmer 10 minutes.', 'Return the meatballs to the sauce and simmer 10 minutes more. Tear in the basil.', 'Cook the spaghetti. Serve with the rest of the parmesan and a romaine salad dressed with lemon. Milk is your snack.'],
    why: 'Egg and parmesan give lean turkey savour and a tender bite, and basil at the end keeps the sauce fresh.',
  },
  {
    id: 'jp-teriyaki', dish: 'Japanese chicken teriyaki', cuisine: 'Japanese', taste: 'Sweet-savoury glaze, gingery, clean',
    plate: 'Glazed chicken thighs, rice, ginger cabbage slaw, cucumber', kcal: 1580, pro: 133,
    ing: [I('Chicken thighs, boneless skinless', 'Meat', 420, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Cabbage', 'Veg', 300, 'g'), I('Cucumbers', 'Veg', 1), I('Green onions', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 2, 'clove'), I('Ginger', 'Veg', 20, 'g'), I('Blueberries', 'Veg', 100, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Low-sodium soy sauce', 'Other', 1.5, 'tbsp'), I('Mirin', 'Other', 1, 'tbsp'), I('Honey', 'Other', 1, 'tsp'), I('Rice vinegar', 'Other', 2, 'tbsp'), I('Olive oil', 'Other', 1, 'tsp')],
    steps: ['Mix the soy sauce, mirin, honey, 2 tbsp water, the garlic and half the grated ginger.', 'Sear the thighs in the oil until deeply browned on both sides, pour in the sauce and let it reduce to a glaze that coats the chicken.', 'Shred the cabbage and toss with the rice vinegar, the rest of the ginger and a pinch of salt. Cook the rice.', 'Slice the chicken over the rice, spoon on the glaze, add the slaw, cucumber and green onions. Yogurt and blueberries are your snack.'],
    why: 'The glaze is sweet and salty at once, so the slaw is all acid and ginger to keep the plate in balance.',
  },
  {
    id: 'gr-souvlaki', dish: 'Greek chicken souvlaki', cuisine: 'Greek', taste: 'Lemony, oregano, garlicky',
    plate: 'Lemon-oregano chicken, rice, Greek salad with feta and olives, tzatziki', kcal: 1640, pro: 137,
    ing: [I('Chicken breast, skinless', 'Meat', 400, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Cucumbers', 'Veg', 2), I('Tomatoes', 'Veg', 2), I('Red onion', 'Veg', .5), I('Romaine lettuce', 'Veg', .5, 'head'), I('Lemons', 'Veg', 2), I('Mint', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 3, 'clove'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Feta', 'Dairy', 40, 'g'), I('Kalamata olives', 'Other', 30, 'g'), I('Dried oregano', 'Other', 2, 'tsp'), I('Olive oil', 'Other', 1, 'tbsp')],
    steps: ['Cut the breast into chunks and toss with the juice of one lemon, 2 garlic cloves, the oregano and 2 tsp of the oil. Leave 20 minutes.', 'Thread onto skewers or spread on a tray and grill or broil until charred at the corners.', 'Chop the tomatoes, one cucumber, the red onion and romaine. Add the olives and crumbled feta and dress with lemon and the last of the oil. Cook the rice.', 'Grate the other cucumber, squeeze it dry, and stir into the yogurt with the last garlic clove and mint for the tzatziki.'],
    why: 'Lean breast needs the fat and salt it gets from feta and olives, and the lemon ties the plate together.',
  },
  {
    id: 'mx-carnitas', dish: 'Mexican carnitas-style pork', cuisine: 'Mexican', taste: 'Citrusy, cumin-rich, crisp-edged',
    plate: 'Orange-cumin pork, rice, charred peppers and onion, pickled red onion, yogurt, cheddar', kcal: 1720, pro: 132,
    ing: [I('Pork tenderloin', 'Meat', 400, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Bell peppers', 'Veg', 2), I('Yellow onion', 'Veg', 1), I('Red onion', 'Veg', .5), I('Oranges', 'Veg', 1), I('Limes', 'Veg', 2), I('Cilantro', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 3, 'clove'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Cheddar', 'Dairy', 30, 'g'), I('Cumin', 'Other', 2, 'tsp'), I('Dried oregano', 'Other', 1, 'tsp'), I('Olive oil', 'Other', 1, 'tbsp')],
    steps: ['Slice the red onion thinly and cover with lime juice and a pinch of salt; it pickles while you cook.', 'Cut the pork into chunks and toss with the orange juice and zest, cumin, oregano and garlic. Roast at 220°C (425°F) until the edges crisp, about 20 minutes, then shred.', 'Char the sliced peppers and yellow onion in the oil over high heat. Cook the rice.', 'Serve the pork over the rice with the peppers, pickled onion, cilantro, yogurt and cheddar.'],
    why: 'Orange and lime give lean tenderloin the brightness that fatty shoulder gets from its fat.',
  },
  {
    id: 'kr-jeyuk', dish: 'Korean spicy pork and cabbage', cuisine: 'Korean', taste: 'Sweet-spicy, gingery, charred',
    plate: 'Gochujang pork with charred cabbage, rice, cucumber pickle', kcal: 1750, pro: 133,
    ing: [I('Lean ground pork', 'Meat', 400, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Cabbage', 'Veg', 300, 'g'), I('Yellow onion', 'Veg', 1), I('Cucumbers', 'Veg', 1), I('Green onions', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 4, 'clove'), I('Ginger', 'Veg', 15, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('1% milk', 'Dairy', 250, 'ml'), I('Gochujang', 'Other', 1, 'tbsp'), I('Low-sodium soy sauce', 'Other', 1, 'tbsp'), I('Rice vinegar', 'Other', 2, 'tbsp'), I('Honey', 'Other', 1, 'tsp')],
    steps: ['Mix the gochujang, soy sauce, honey, 1 tbsp rice vinegar, 3 garlic cloves and the grated ginger.', 'Brown the pork hard in a wide pan, then push it aside and char the sliced onion and cabbage in the same pan.', 'Pour the sauce over everything and toss until it coats and sizzles. Finish with the green onions. Cook the rice.', 'Slice the cucumber and toss with the last of the vinegar, the last garlic clove and a pinch of chili flakes. Yogurt and milk are your snacks.'],
    why: 'Charred cabbage turns sweet and stands up to the chili, and the sour pickle resets your palate.',
  },
  {
    id: 'in-tandoori-cod', dish: 'Indian tandoori cod', cuisine: 'Indian', taste: 'Charred, tangy, cumin-warm',
    plate: 'Yogurt-marinated cod, lemon rice, roast cauliflower, kachumber salad, raita', kcal: 1610, pro: 135,
    ing: [I('Cod fillets', 'Meat', 450, 'g'), I(RICE, 'Carbs', 200, 'g'), I('Cauliflower', 'Veg', 300, 'g'), I('Tomatoes', 'Veg', 1), I('Red onion', 'Veg', .5), I('Cucumbers', 'Veg', 1), I('Lemons', 'Veg', 2), I('Cilantro', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 2, 'clove'), I('Ginger', 'Veg', 15, 'g'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('1% milk', 'Dairy', 250, 'ml'), I('Garam masala', 'Other', 2, 'tsp'), I('Smoked paprika', 'Other', 1, 'tsp'), I('Cumin', 'Other', 1, 'tsp'), I('Chili powder', 'Other', .5, 'tsp'), I('Olive oil', 'Other', 1, 'tbsp')],
    steps: ['Mix 100 g of the yogurt with the garam masala, paprika, chili, garlic, ginger and the juice of one lemon. Coat the cod and leave it 20 minutes.', 'Roast the cauliflower with the oil and cumin at 220°C (425°F). Put the cod on the same tray for the last 10 minutes, until it flakes and chars at the edges.', 'Cook the rice and stir through lemon zest. Chop the tomato, red onion and half the cucumber with cilantro and lemon for the kachumber.', 'Grate the rest of the cucumber into the remaining yogurt for the raita. Milk is your snack.'],
    why: 'The yogurt marinade keeps lean cod moist under high heat, and the sharp salad does what the fish cannot.',
  },
  {
    id: 'th-green-curry', dish: 'Thai green curry shrimp', cuisine: 'Thai', taste: 'Creamy, aromatic, gently hot',
    plate: 'Shrimp in green curry with bok choy and peppers, jasmine rice, Thai basil', kcal: 1670, pro: 134,
    ing: [I('Raw shrimp, peeled', 'Meat', 400, 'g'), I(RICE, 'Carbs', 200, 'g'), I('Bok choy', 'Veg', 300, 'g'), I('Bell peppers', 'Veg', 1), I('Limes', 'Veg', 1), I('Thai basil', 'Veg', .5, 'bunch'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('1% milk', 'Dairy', 250, 'ml'), I('Light coconut milk', 'Other', 300, 'ml'), I('Thai green curry paste', 'Other', 1.5, 'tbsp'), I('Fish sauce', 'Other', 1, 'tsp'), I('Honey', 'Other', 1, 'tsp')],
    steps: ['Fry the curry paste in a splash of the coconut milk until it smells toasted, about 2 minutes.', 'Add the rest of the coconut milk, the honey and fish sauce, and simmer 5 minutes. Add the sliced pepper and the bok choy stems.', 'Add the shrimp and the bok choy leaves and cook just until the shrimp turn pink, about 3 minutes. Finish with lime juice and the basil.', 'Serve over the rice. Yogurt and milk are your snacks.'],
    why: 'Coconut cream rounds off the curry heat, and lime and basil at the end keep it from tasting heavy.',
  },
  {
    id: 'me-hashweh', dish: 'Lebanese spiced beef rice', cuisine: 'Middle Eastern', taste: 'Warm-spiced, savoury, cooling',
    plate: 'Cinnamon-allspice beef rice, cucumber-mint yogurt, tomato salad', kcal: 1640, pro: 130,
    ing: [I('93/7 lean ground beef', 'Meat', 420, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Yellow onion', 'Veg', 1), I('Tomatoes', 'Veg', 2), I('Cucumbers', 'Veg', 1), I('Romaine lettuce', 'Veg', .5, 'head'), I('Lemons', 'Veg', 1), I('Mint', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 2, 'clove'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Cinnamon', 'Other', 1, 'tsp'), I('Allspice', 'Other', 1, 'tsp'), I('Cumin', 'Other', .5, 'tsp'), I('Olive oil', 'Other', 2, 'tsp')],
    steps: ['Brown the beef with the chopped onion, then stir in the cinnamon, allspice and cumin.', 'Add the rinsed rice and 350 ml water, bring to a boil, cover and cook on low for 15 minutes. Rest 5 minutes and fluff.', 'Grate the cucumber, squeeze it dry, and stir into the yogurt with the garlic and most of the mint.', 'Chop the tomatoes and romaine, dress with lemon, oil and the last mint. Serve the rice with the yogurt alongside.'],
    why: 'Sweet spice makes the beef taste rich, and cold cucumber yogurt is the contrast the dish is built on.',
  },
  {
    id: 'it-cacciatore', dish: 'Italian chicken cacciatore', cuisine: 'Italian', taste: 'Rosemary, peppers, olive-salty',
    plate: 'Braised chicken thighs with peppers and olives, rice, parmesan', kcal: 1710, pro: 133,
    ing: [I('Chicken thighs, boneless skinless', 'Meat', 420, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Bell peppers', 'Veg', 2), I('Yellow onion', 'Veg', 1), I('Garlic', 'Veg', 3, 'clove'), I('Rosemary sprigs', 'Veg', 2), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Parmesan', 'Dairy', 15, 'g'), I('Canned crushed tomatoes', 'Other', 300, 'g'), I('Kalamata olives', 'Other', 30, 'g'), I('Dried oregano', 'Other', 1, 'tsp'), I('Olive oil', 'Other', 2, 'tsp')],
    steps: ['Brown the thighs in the oil and set aside. Soften the sliced peppers, onion and garlic in the same pan.', 'Add the tomatoes, rosemary, oregano and olives, return the chicken, cover and simmer 25 minutes.', 'Uncover and cook 5 minutes more so the sauce thickens. Cook the rice.', 'Serve over the rice with the parmesan grated on top. Yogurt is your snack.'],
    why: 'Peppers and olives bring sweetness and salt to a braise that would otherwise be all tomato.',
  },
  {
    id: 'jp-salmon', dish: 'Japanese ginger salmon', cuisine: 'Japanese', taste: 'Buttery, gingery, vinegar-bright',
    plate: 'Roast salmon, rice, cucumber and cabbage sunomono, lemon', kcal: 1710, pro: 128,
    ing: [I('Salmon fillets', 'Meat', 420, 'g'), I(RICE, 'Carbs', 150, 'g'), I('Cucumbers', 'Veg', 2), I('Cabbage', 'Veg', 150, 'g'), I('Green onions', 'Veg', .5, 'bunch'), I('Ginger', 'Veg', 20, 'g'), I('Lemons', 'Veg', 1), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Rice vinegar', 'Other', 3, 'tbsp'), I('Low-sodium soy sauce', 'Other', 1, 'tbsp'), I('Honey', 'Other', 1, 'tsp')],
    steps: ['Slice the cucumbers and cabbage thinly, salt them lightly for 10 minutes, then squeeze dry. Dress with the vinegar, honey and half the ginger.', 'Rub the salmon with the soy sauce and the rest of the grated ginger. Roast at 220°C (425°F) for 10 to 12 minutes, until it just flakes.', 'Cook the rice.', 'Serve the salmon on the rice with the sunomono, lemon wedges and green onions. Yogurt is your snack.'],
    why: 'Salmon is rich on its own, so everything beside it is sour, cold and crisp.',
  },
  {
    id: 'gr-gyro', dish: 'Greek pork gyro bowl', cuisine: 'Greek', taste: 'Oregano-garlic, charred, cool',
    plate: 'Pressed and seared gyro pork, rice, cabbage, tomato, red onion, feta, tzatziki', kcal: 1680, pro: 128,
    ing: [I('Lean ground pork', 'Meat', 400, 'g'), I(RICE, 'Carbs', 175, 'g'), I('Cabbage', 'Veg', 200, 'g'), I('Tomatoes', 'Veg', 1), I('Cucumbers', 'Veg', 1), I('Red onion', 'Veg', .5), I('Lemons', 'Veg', 1), I('Mint', 'Veg', .5, 'bunch'), I('Garlic', 'Veg', 3, 'clove'), I('Plain Greek yogurt, 2%', 'Dairy', 250, 'g'), I('Feta', 'Dairy', 30, 'g'), I('Dried oregano', 'Other', 2, 'tsp'), I('Smoked paprika', 'Other', 1, 'tsp'), I('Cumin', 'Other', .5, 'tsp'), I('Olive oil', 'Other', 1, 'tsp')],
    steps: ['Knead the pork with 2 garlic cloves, the oregano, paprika, cumin and a pinch of salt until it turns sticky. Press it flat into a loaf on a tray.', 'Bake at 200°C (400°F) for 20 minutes, then slice thinly and crisp the slices in the oil in a hot pan.', 'Shred the cabbage and toss with lemon. Chop the tomato and red onion. Cook the rice.', 'Grate the cucumber, squeeze it dry, and stir into the yogurt with the last garlic clove and mint. Serve everything over the rice with the feta.'],
    why: 'Kneading the pork until sticky gives it the dense gyro bite, and the cold tzatziki cools the spice.',
  },
]

/* the plan: how many days, which dish on each, which cuisines the swap sheet leads with */
export const CUISINES = [...new Set(LIBRARY.map(d => d.cuisine))]
export const DEFAULT_DAYS = 5
export const MAX_DAYS = 7
export const DEFAULT_IDS = LIBRARY.slice(0, DEFAULT_DAYS).map(d => d.id)
const byId = new Map(LIBRARY.map(d => [d.id, d]))
export const dishById = (id: string) => byId.get(id)

/* fill the plan out to n dishes: the selected cuisines first in library order, then anything, then (never, with 21 dishes) a repeat */
export function fillIds(ids: string[], n: number, cuisines: string[]): string[] {
  const out = ids.slice(0, n)
  while (out.length < n) {
    const free = LIBRARY.filter(d => !out.includes(d.id))
    const pick = free.find(d => !cuisines.length || cuisines.includes(d.cuisine)) ?? free[0] ?? LIBRARY[out.length % LIBRARY.length]
    out.push(pick.id)
  }
  return out
}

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
export function shopRows(week: Day[], factor: (d: Day) => number): { cat: Cat; rows: ShopRow[] }[] {
  const agg: Record<string, ShopRow> = {}
  for (const d of week) {
    const f = factor(d)
    for (const x of d.ing) (agg[x.item] ||= { item: x.item, cat: x.cat, u: x.u, q: 0 }).q += x.q * f
  }
  return CATS.map(cat => ({ cat, rows: Object.values(agg).filter(a => a.cat === cat) }))
}
export const listText = (groups: { cat: Cat; rows: ShopRow[] }[]) =>
  groups.map(g => g.cat.toUpperCase() + '\n' + g.rows.map(a => '- ' + a.item + ': ' + amount(a.q, a.u, true)).join('\n')).join('\n\n')
