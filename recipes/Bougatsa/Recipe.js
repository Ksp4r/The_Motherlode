const recipeData = {"title":"Bougatsa","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Bougatsa`,`Dessert`);
	h.add('This Bougatsa pastry is made of velvety custard cream tucked inside a very crispy filo and served with plenty of icing sugar and cinnamon on top!');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','realgreekrecipes.com');

i = new ingredient('');
	i.add(450, 'g phyllo pastry sheets');
	i.add(200, 'g butter','melted');
	i.add(1000, 'ml fresh milk');
	i.add(100, 'g sugar');
	i.add(1, ' tsp vanilla extract');
	i.add(40, 'g cornstarch');
	i.add(4, ' large eggs');
	i.add('Icing sugar');
	i.add('Ground cinnamon');

m = new method('For the Cream:');
	m.add('In a mixing bowl whisk together the eggs and cornstarch. Set aside.');
	m.add('In a cooking pot add milk, sugar, and vanilla extract. Heat over medium-high heat.');
	m.add('Once milk reaches a boiling point remove from heat. Using a ladle, start pouring milk slowly, into the egg mixture while whisking constantly.');
	m.add('Incorporate half the milk into the eggs and then transfer the mixture back to the pot.');
	m.add('Transfer pot back to the heat and keep whisking until cream thickens.');
	m.add('Set cream aside while you prepare the base.');

m = new method('For the Base:');
	m.add('Preheat oven to 200&deg;C. Lay open the filo stack on your working surface. Grease a 38 x 25cm baking dish with melted butter.');
	m.add('Take one filo sheet and gather it up together (to make it look wavy) to the corner of the dish. Repeat process with 4 more filo sheets to cover the whole bottom of the dish.');
	m.add('Drizzle using the &frac13; of the melted butter.');
	m.add('Bake filo for 5 minutes or until it gets a golden color all over on top.');
	m.add('Remove from the oven and spread the cream evenly on top. Add the remaining filo sheets exactly the same way as you did for the base. You may tear a filo sheet apart in order to fill empty spaces. Drizzle remaining butter on top.');
	m.add('Bake for another 10-15 minutes, or until filo looks crispy and deep golden in color. Set pastry aside for 10-15 minutes.');
	m.add('Dust with plenty of icing sugar and cinnamon. Ready to cut and serve!');

n = new notes();
	n.phyllo();
	
n = new nutrition();
	n.energy.cals = 825;
	n.protein.g = 22;
	n.fat.g = 46;
	n.sfat.g = 24;
	n.chol.mg = 451;
	n.carbs.g = 80;
	n.sugar.g = 33;
	n.fibre.g = 2;
	n.Na.mg = 553;
	n.K.mg = 65;
n.show();
	


