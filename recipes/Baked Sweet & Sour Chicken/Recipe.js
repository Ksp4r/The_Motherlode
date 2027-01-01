const recipeData = {"title":"Baked Sweet & Sour Chicken","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":["Chicken Breast"],"keyword":[]}

//Version 2.3.1





base = 4;

h = new header(`Baked Sweet & Sour Chicken`,`Main`);
	h.add('Healthier version of everybody’s favourite Sweet & Sour Chicken! Crispy chicken with a Sweet & Sour Sauce that’s a million times better than take out.');

i = new info('Cook Time', '40 min');

i = new serving('Yield', base, 'Serves');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('Chicken:');
	i.add(500, 'g chicken breast');
	i.add(0.5, ' tsp salt');
	i.add(2, ' eggs');
	i.add(1, ' cup cornflour');
	i.add(5, ' tbsp oil');
	i.add('oil spray');

i = new ingredient('Stir Fry:');
	i.add(0.5, ' tbsp oil');
	i.add(1, ' clove garlic');
	i.add(1, ' small onion');
i.add(1.5cm pieces');
	i.add(0.5, ' each red / green capsicum','cut into bite-sized pieces');
	i.add(250, 'g pineapple pieces');

i = new ingredient('Sauce:');
	i.add(0.5, ' cup brown sugar');
	i.add(1/3, ' cup apple cider vinegar');
	i.add(2, ' tbsp pineapple juice');
	i.add(3, ' tbsp ketchup');
	i.add(1, ' tsp Worcestershire sauce');
	i.add(1, ' tsp soy sauce');
	i.add(1, ' tsp oyster sauce');
	i.add(0.25, ' tap salt');
	i.add(1, ' tsp cornflour + 4 tbsp water','mixed');

m = new method('Chicken:');
	m.add('Preheat oven to 200&deg;C.');
	m.add('Sprinkle chicken with salt, coat with eggs. Drain excess egg.');
	m.add('Place cornflour in ziplock bag, add chicken (shake off excess egg), shake to coat well.');
	m.add('Heat oil in large skillet on high, add chicken and cook for 2 minutes so the outside is light golden and crispy, but inside is still raw.');
	m.add('Bake for 15 to 20 minutes until light golden and crispy.');

m = new method('Stir fry and sauce:');
	m.add('Discard oil in skillet, wipe with paper towel. Add &frac12; tbsp oil, cook garlic for 20 sec, cook onion for 2 min, then cook bell peppers for 1 min.');
	m.add('Add Sauce ingredients, whisk and bring to simmer and cook until thickens to a syrup consistency. Stir through pineapple pieces.');
	m.add('Add crispy baked chicken and toss in sauce. Serve with rice.');
	


