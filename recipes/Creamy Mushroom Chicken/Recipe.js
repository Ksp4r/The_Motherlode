const recipeData = {"title":"Creamy Mushroom Chicken","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Creamy Mushroom Chicken`,`Main`);
	h.add('This creamy mushroom chicken recipe features juicy golden chicken breasts and a creamy garlic parmesan mushroom sauce. Ready in 20 minutes!');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Maya Krampf');

i = new ingredient('');
	i.add(225, 'g chicken breast','boneless and skinless');
	i.add(2, ' tsp sea salt');
	i.add(0.5, ' tsp black pepper');
	i.add(1, ' tbsp olive oil');
	i.add(1, ' cup cremini mushrooms','sliced');
	i.add(0.5, ' cup cooked bacon','optional, chopped');
	i.add(2, ' cloves garlic','crushed');
	i.add(3, ' sprigs fresh thyme');
	i.add(1, ' tsp cajun seasoning','optional');
	i.add(1, ' cup thickened cream');
	i.add(1, ' tbsp parmesan','grated, extra for garnish');

m = new method('');
	m.add('Pat the chicken dry with paper towels and season with salt and pepper. Heat the oil in a large skillet over medium-high heat. Sear the chicken, about 4-8 minutes per side, until browned and cooked through. Transfer to a plate and cover to keep warm.');
	m.add('Add the mushrooms, bacon, garlic, thyme, and Cajun seasoning to the same skillet. Cook for 3-5 minutes, until the mushrooms are browned. Stir in cream. Bring to a simmer.');
	m.add('Stir in the parmesan cheese, until the sauce is smooth. Return the chicken to the skillet and cover with sauce. Cook for 1 minute to reheat the chicken, if needed.');
	m.add('If desired, garnish with more parmesan.');

n = new nutrition();
	n.energy.cals = 396;
	n.protein.g = 52.9;
	n.fat.g = 18.1;
	n.carbs.g = 2.4;
	n.sugar.g = 0.4;
	n.fibre.g = 0.5;
n.show();



