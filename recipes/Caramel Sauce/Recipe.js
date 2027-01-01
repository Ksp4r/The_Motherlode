const recipeData = {"title":"Caramel Sauce","version":"1.0.0","type":"Condiment","meal":["Condiment"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Caramel Sauce`,`Condiment`);
	h.add('');
	
i = new info('Prep Time','3 min');
	
i = new info('Cook Time','2 min');
	
i = new serving('Yield', 1, 'Cups');
	
i = new info('Derivative','Shugary Sweets');
	
i = new ingredient('');
	i.add(0.5, ' cup light brown sugar','packed');
	i.add(0.5, ' cup sugar');
	i.add(0.5, ' cup unsalted butter');
	i.add(0.25, ' cup thickened cream');
	
m = new method('');
	m.add('In a saucepan over medium high heat, combine sugars, butter and heavy cream. Bring to a boil and stir continuously. Boil (at a rolling boil) for about 2 minutes.');
	


