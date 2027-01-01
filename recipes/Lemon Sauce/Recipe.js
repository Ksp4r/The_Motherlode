const recipeData = {"title":"Lemon Sauce","version":"1.0.0","type":"Condiment","meal":["Condiment"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Lemon Sauce`,`Condiment`);

i = new info('Prep Time','3 min');

i = new info('Cook Time', '1 min');

i = new serving('Yield', 1, 'Cups');

i = new info('Derivative','Shugary Sweets');

i = new ingredient('');
	i.add(1, ' cup sugar');
	i.add(0.5, ' cup unsalted butter');
	i.add(0.25, ' cup water');
	i.add(1, ' large egg','well beaten');
	i.add(3, ' tbsp fresh lemon juice');

m = new method('');
	m.add('Combine sugar, butter, water, egg, and lemon juice in small saucepan. Bring to a boil, stirring constantly. Boil 1 minute.');


