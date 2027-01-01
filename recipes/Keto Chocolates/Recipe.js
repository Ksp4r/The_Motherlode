const recipeData = {"title":"Keto Chocolates","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Keto"],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Keto Chocolates`,`Dessert`);
	h.add('These are so delicious and the most divine way of eating your fats! You can be creative with these and use this chocolate to coat macadamia nuts or simply add chopped nuts to them! These are very grand topped with cacao nibs!');
	
i = new info('Derivative','Deborah Murtagh');
	
i = new ingredient('');
	i.add(350, 'g coconut oil');
	i.add(50, 'g cacao butter');
	i.add(0.5, ' cup yacon syrup','or 1 - 2 tbsp pure maple syrup');
	i.add(1, ' tsp vanilla extract','optional');
	i.add(0.75, ' cup cacao powder');
	i.add('Cacao nibs','optional, to top');
	
m = new method('');
	m.add('Gently soften the coconut oil by placing the jar into a hot water bath.');
	m.add('In a double boiler gently melt your cacao butter but try not to overheat. Allow it to cool a little before blending with other ingredients.');
	m.add('Whiz all the ingredients in your blender until smooth, taking care not to overheat the oil or it will separate. An immersion type blender can be used for this, or a normal jug blender.');
	m.add('Pour into silicon ice cube or chocolate moulds and top with cacao nibs if using.');
	m.add('Place into the freezer to set.');
	
n = new notes();
	n.add('30grams of these chocolates equals one fat serve. If you use maple syrup, this also counts as a fruit serve');
	


