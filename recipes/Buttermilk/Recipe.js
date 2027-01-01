const recipeData = {"title":"Buttermilk","version":"1.0.0","type":"Condiment","meal":["Condiment"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Buttermilk`,`Condiment`);
	h.add('Many recipes call for buttermilk, and there is no doubt that buttermilk deepens the flavor and richness of the recipes that call for it. This is the best Buttermilk Substitute you’ll need.');
	
i = new info('Prep Time', '1 min');
	
i = new info('Cook Time', '10 min');
	
i = new serving('Yield', 1, 'Cups');
	
i = new info('Derivative','Shugary Sweets');
	
i = new ingredient('');
	i.add(1, ' cup milk');
	i.add(1, ' tbsp lemon juice','or white vinegar');
	
m = new method('');
	m.add('Add milk and lemon juice in a measuring cup. Stir and let the mixture sit for about 10 minutes. <note-ref>At the end of that time, you will see the milk begin to curdle.</note-ref>');
	
n = new notes();
	n.add('It can be kept in the refrigerator for up to two weeks or frozen for up to three months.');
	
n = new nutrition();
	n.energy.cals = 8;
	n.carbs.g = 1;
	n.protein.g = 1;
	n.chol.mg = 1;
	n.Na.mg = 7;
	n.sugar.g = 1;
n.show();


