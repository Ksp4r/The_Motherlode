const recipeData = {"title":"Keto Bread Rolls","version":"2.4.0","type":"Side","meal":["Side","Loaf"],"style":[],"diet":["Keto","Vegetarian","Lactose Free","Nut Free","Gluten Free"],"hero":[],"keyword":["Fast","Simple"]}

//Version 2.4.0






h = new header(`Keto Bread Rolls`,`Side`);
	h.add('Keto Bread that is NOT eggy or full of mozzarella cheese!  This is our favorite Keto roll and I can’t wait for you to try it!');
	h.add('Pair them with soup, use them for hamburgers, or as garlic bread!');
	
i = new serving('Yield', 16, 'Rolls');
	
i = new info('Derivative','Simple Fun Keto');
	
i = new ingredient('');
	i.add(1.25, ' cups almond flour');
	i.add(3, ' tbsp flaxseed meal');
	i.add(2, ' tbsp psyllium husk');
	i.add(2, ' tsp baking powder');
	i.add(1, ' tsp garlic salt','or Italian seasoning');
	i.add(2, ' tsp apple cider vinegar');
	i.add(3, ' egg whites');
	i.add(1, ' cup water','boiling');
	
m = new method('');
	m.add('Preheat oven to 175&deg;C.');
	m.add('Stir the dry ingredients together. Then mix in the apple cider vinegar and egg whites.');
	m.add('Add in one cup boiling water. <note-ref>Be careful not to over mix. The dough should be sticky, spongy, but pull away from the side of the bowl.</note-ref>');
	m.add('Bake for 45-50 minutes');
	
n = new notes();
	n.add('A Cookie Scoop works great to dish these out.');
	
n = new nutrition();
	n.serve = '2 Rolls';
	n.energy.cals = 130;
	n.fat.g = 10;
	n.carbs.g = 5;
	n.fibre.g = 3;
	n.protein.g = 6;
n.show();
	


