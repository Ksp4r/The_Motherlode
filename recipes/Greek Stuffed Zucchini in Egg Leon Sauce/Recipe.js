const recipeData = {"title":"Greek Stuffed Zucchini in Egg Leon Sauce","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Greek Stuffed Zucchini in Egg Leon Sauce`,`Side`);
	h.add('');
	
i = new info('Prep Time','30 min');
	
i = new info('Cook Time','40 min');
	
i = new serving('Yield', 4, 'Serves');
	
i = new info('Derivative','Akis Petretzikis');
	
i = new ingredient('');
	i.add(8, ' zucchinis');
	i.add(1, ' onion','finely chopped');
	i.add(1, ' clove garlic','finely chopped');
	i.add(1, ' carrot','diced');
	i.add(3, ' + 3 tbsp olive oil','separated');
	i.add('Salt and pepper');
	i.add(150, 'g round grain rice');
	i.add(50, 'g white wine');
	i.add(1, ' + 1 cup water','separated');
	i.add(400, 'g ground beef');
	i.add(1/3, ' bunch parsley','finely chopped');
	i.add(1/3, ' bunch mint','finely chopped');
	i.add(1/3, ' bunch dill','finely chopped');
	i.add(1, ' lemon','zested');
	i.add(1, ' tbsp lemon juice');
	
i = new ingredient('Egg Lemon Sauce:');
	i.add(80, 'g butter');
	i.add(80, 'g plain flour');
	i.add(700, 'ml water');
	i.add(1, ' chicken bouillon cube');
	i.add(2, ' lemons','zested');
	i.add(2, ' lemons','zested');
	i.add('Salt and pepper');
	i.add(1, ' pinch nutmeg');
	i.add(2, ' egg yolks');
	i.add(1, ' tbsp dill');
	i.add(1, ' tbsp parsley');
	i.add(1, ' tbsp mint');
	
i = new ingredient('To Serve:');
	i.add('Fresh herbs');
	i.add('Lemon wedges');
	i.add('Garlic bread');
	
m = new method('Cook the Zucchini:');
	m.add('Cut off the zucchini ends. Use a vegetable corer to remove the zucchini’s flesh, creating space to add the filling and place it in a bowl. Dice half of the zucchini flesh.');
	m.add('Place a pan over high heat and let it get hot. Add 3 tablespoons of olive oil to the hot pan. Add the vegetables, salt and pepper. Sauté for 8-10 minutes, until they caramelize.');
	m.add('Add the rice, the ground beef, wine and 1 cup of water. Lower heat to medium and cook for 3-4 minutes, until the moisture evaporates.');
	m.add('Add the parsley, dill, mint, salt and pepper and mix thoroughly. Fill the zucchini with the mixture and arrange them nicely in a pot.');
	m.add('Add salt and pepper and the remaining water and olive oil. Place over low heat and simmer for 40 minutes.');
	m.add('When ready, remove from heat and set aside.');
	
m = new method('Make the Sauce:');
	m.add('Place a pot over medium heat. Add the butter and let it melt.');
	m.add('Add the flour and whisk. Sauté until it turns light golden.');
	m.add('Add the water in batches while whisking continuously. Add the bouillon cube and mix until the sauce thickens.');
	m.add('Remove from heat and add the lemon zest, lemon juice, salt, pepper, nutmeg, egg yolks, dill and parsley. Mix thoroughly.');
	m.add('Drizzle over the zucchini. Serve with fresh herbs and lemon wedges.');
	
n = new nutrition();
	n.serve = 160;
	n.energy.cals = 150;
	n.fat.g = 6.9;
	n.sfat.g = 3.5;
	n.carbs.g = 13;
	n.sugar.g = 2.1;
	n.protein.g = 8;
	n.fibre.g = 1.8;
	n.Na.mg = 496;
n.show();
	


