const recipeData = {"title":"Copycat Panera Macaroni & Cheese","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Copycat Panera Macaroni & Cheese`,`Main`,`Creamy white cheddar macaroni and cheese just like Panera. Give this copycat version a try. Oh and it’s quick and easy on the stove top too!!`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 8, 'Serves');

i = new info('Derivative','Shugary Sweets');

i = new ingredient('');
	i.add(0.25, ' cup unsalted butter');
	i.add(0.25, ' cup plain flour');
	i.add(1, ' cup whole milk');
	i.add(2, ' cups thickened cream');
	i.add(2, ' cups white cheddar cheese<note-ref>, shredded');
	i.add(1, ' tsp cooking salt');
	i.add(1, ' tsp black pepper');
	i.add(1, ' tsp dry mustard');
	i.add(500, 'g pasta<note-ref>, cavatappi, shells or elbow, cooked per directions and ddrained');

m = new method('');
	m.add('In a large pot on medium high heat, add butter until melted. Whisk in the flour and cook for about one minute. Reduce heat to medium and add milk, heavy cream, salt, dry mustard and pepper.');
	m.add('Continue whisking until it begins to bubble. Reduce to low and add white cheddar. Stir until melted.');
	m.add('Add cooked pasta, stirring until combined. Remove from heat and allow to sit about 5 minutes to thicken. Season with additional salt and pepper if desired.');

n = new notes();
	n.add('Use a good quality cheese for best flavor. We choose Cabot white cheddar for best results.');
	n.add('Shred your own cheese!');

n = new nutrition();
	n.energy = '519cal';
	n.protein.v = '14g';
	n.fat.v = '39g';
	n.sfat.v = '24g';
	n.chol.v = '115mg';
	n.carbs.v = '29g';
	n.sugar.v = '2g';
	n.fibre.v = '1g';
	n.Na.v = '379mg';
n.show();
	


