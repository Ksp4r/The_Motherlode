const recipeData = {"title":"Creamy Chicken Breast in Spinach Parmesan Sauce","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Creamy Chicken Breast in Spinach Parmesan Sauce`,`Main`,`This creamy chicken breast recipe is an easy one-pan chicken dish that will wow the entire family for dinner!`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','eatwell 101');

i = new ingredient('Creamy Chicken Breast:');
	i.add(4, ' chicken breasts');
	i.add(4, ' tbsp butter');
	i.add(1, ' tsp salt and pepper<note-ref>, or to taste');
	i.add(1, ' tsp oregano<note-ref>, separated');
	i.add('sun-dried tomato oil');

i = new ingredient('Spinach Parmesan Sauce:');
	i.add(2, ' tbsp butter<note-ref>, separated');
	i.add(1, ' tsp oregano<note-ref>, separated');
	i.add(2, ' medium onions<note-ref>, minced');
	i.add(8, ' cloves garlic<note-ref>, minced');
	i.add(2, ' small jar sun-dried tomatoes<note-ref>, drained and chopped');
	i.add(1, ' cup chicken broth');
	i.add(1, ' cup thickened cream');
	i.add(2/3, ' cup parmesan<note-ref>, grated');
	i.add(2, ' cups spinach<note-ref>, or more as desired');

m = new method('');
	m.add('To make the creamy chicken breast recipe: Thoroughly season chicken breasts with salt, pepper, and oregano on both sides.');
	m.add(' In a large skillet, melt the butter with a bit of oil from the sun-dried tomatoes over medium-high heat.  Add chicken breasts and cook for about 4 minutes on each side until browned. Once done and no longer pink, transfer grilled chicken breasts to a plate and set aside.');
	m.add('To make the creamy spinach parmesan sauce, add the remaining butter to the same pan. Cook onion, garlic, oregano, and sun-dried tomatoes. Slowly add chicken broth, heavy cream, and Parmesan cheese and mix to combine until smooth while simmering for 2-3 minutes. Adjust seasoning with salt and pepper.');
	m.add('Add spinach to the mixture and continue cooking until wilted. Add the chicken breasts back to the pan and reheat for 2-3 minutes. Serve the creamy chicken with spinach and parmesan sauce immediately, garnished with fresh chopped parsley. Enjoy!');

n = new nutrition();
	n.energy = '564cal';
	n.protein.v = '46g';
	n.fat.v = '37.98g';
	n.sfat.v = '16.86g';
	n.chol.v = '179.65g';
	n.carbs.v = '8.65g';
	n.sugar.v = '2.36g';
	n.fibre.v = '2.05g';
	n.Na.v = '804mg';
	n.K.v = '807mg';
n.show();
	


