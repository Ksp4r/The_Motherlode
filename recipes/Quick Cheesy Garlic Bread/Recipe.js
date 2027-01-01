const recipeData = {"title":"Quick Cheesy Garlic Bread","version":"2.4.0","type":"Side","meal":["Side","Loaf"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Bread"],"keyword":["Fast","Simple"]}

//Version 2.4.0






h = new header(`Quick Cheesy Garlic Bread`,`Side`);
	h.add('The quickest and BEST way to make Cheesy Garlic Bread - just drizzle with melted garlic butter, bake, top with cheese then melt. Perfect shape for dunking into soups and stews, or upgrade any meal!');

i = new info('Prep Time', '5 min');

i = new info('Cook Time','25 min');

i = new serving('Yield', 8, 'Slices');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(1, ' bread loaf','~30cm long, note 1');
	i.add(100, 'g unsalted butter');
	i.add(0.5, ' tsp salt');
	i.add(3, ' cloves garlic');
	i.add(250, 'g mozzarella','grated, or other melting cheese');
	i.add('Parsley','optional, for garnish');

m = new method();
	m.add('Preheat oven to 160&deg;C. Mix together the butter, garlic and salt.');
	m.add('Cut the bread in half horizontally. Drizzle with butter. <note-ref>Don’t miss any patches!</note-ref>');
	m.add('Bake for 20 minutes until bread is crispy on the edges.');
	m.add('Turn the ovne up to 200&deg;C. Top the bread with cheese and bake for 7 - 10 minutes until the cheese is melted and bubbly.');
	m.add('Sprinkle with parsley, slice the bread and serve immediately as a side for meals, or for dunking in soups and stews!');

n = new notes();
	n.add('I prefer making this with softer bread loaves like Ciabattam Vienna and "normal" bread, rather than sourdough. Flatter (rather than tall) works better (optimal bread to butter ratio!). Works perfectly with sourdough too, I just like the softer bread for this recipe. Personal taste.');
	n.add('This is a method more than exact recipe, so make it your own! Spread with pesto or other antipasto-type spreads eg olive tapenade, add dried herbs, truffle butter or oil, add sprinkle of parmesan.');
	n.add('Best served fresh. To reheat, wrap in foil and reheat in oven. Assemble by drizzling bread with butter, then wrap and store in fridge until ready to bake.');

n = new nutrition();
	n.energy.cals = 267;
	n.carbs.g = 25;
	n.protein.g = 10;
	n.fat.g = 13;
	n.sfat.g = 8;
	n.chol.mg = 39;
	n.Na.mg = 563;
	n.K.mg = 20;
	n.vitA.IU = 400;
	n.vitC.mg = 0.2;
	n.Ca.mg = 117;
	n.Fe.mg = 1.5;
n.show();


