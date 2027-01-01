const recipeData = {"title":"Christmas Mocktail","version":"2.3.1","type":"Drink","meal":["Drink"],"style":[],"diet":["Vegan","Vegetarian","Lactose Free","Nut Free","Gluten Free"],"hero":["Apple","Orange","Cranberry"],"keyword":["Christmas"]}

//Version 2.3.1






h = new header(`Christmas Mocktail`,`Drink`);
	h.add('This Christmas Mocktail has cranberry juice, orange juice, apple cider, and ginger ale. Refreshing and a perfect non-alcoholic option to serve your guests this holiday! Add fun garnishes for the perfect holiday drink!');

i = new info('Prep Time','2 min');
  
i = new serving('Yield', 1, 'Serve');

i = new info('Derivative','Love Bakes Good Cakes');

i = new ingredient('');
	i.add(60, 'ml cranberry juice');
	i.add(60, 'ml apple cider ','or apple juice');
	i.add(30, 'ml orange juice');
	i.add(60, 'ml ginger ale');
	i.add('Ice');

m = new method('');
	m.add('Fill a tall glass with ice. Add the cranberry juice, apple cider, and orange juice, stir to combine. ');
	m.add('Top with ginger ale. Serve with garnishes of your choice.');

n = new notes();
	n.add('This can also be made in a large pitcher. Keep the measurements the same, 2 cranberry juice, 2 apple cider, 2 ginger ale, to 1 orange juice.');
	n.add('Want to add alcohol? Gin, vodka, rum, or tequila are all good choices!');

n = new nutrition();
	n.serve = '210ml';
	n.energy.cals = 204;
	n.protein.g = 1;
	n.carbs.g = 50;
	n.sugar.g = 44;
	n.fibre.g = 1;
	n.Na.mg = 21;
n.show();

	


