const recipeData = {"title":"Apple Cinnamon French Toast","version":"2.3.1","type":"Breakfast","meal":["Breakfast","Loaf"],"style":[],"diet":[],"hero":["Apple"],"keyword":["Fast","Simple"]}

//Version 2.3.1






new header(`Apple Cinnamon French Toast`,`Breakfast`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 2, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Cinnamon Apples:');
	i.add(2, ' small red apples','or 1 large');
	i.add(0.25, ' cup white sugar');
	i.add(0.25, ' tsp cinnamon');
	i.add(1.5, ' tbsp butter');
	i.add(2, ' tbsp water');

i = new ingredient('French Toast:');
	i.add(4, ' slices white bread','stale');
	i.add(2, ' eggs');
	i.add(0.25, ' cup milk');
	i.add(2, ' tbsp butter');
	i.add(1, ' pinch salt');

m = new method('');
	m.add('Put the sugar, butter and cinnamon in a small saucepan over medium high heat.');
	m.add('Meanwhile, cut the apple into 7mm thick wedges, leaving the skin on.');
	m.add('Add the apple and water to the saucepan - it doesn’t matter if the butter/sugar hasn’t completely melted yet.');
	m.add('Stir gently every now and let it simmer away until the apples have slightly softened and the syrup turns into a maple syrup consistency. Remove from heat and set aside.');
	m.add('While the sauce is simmering away, whisk together the egg, milk, butter and salt into a bowl.');
	m.add('Melt the butter in a large pan over medium high heat.<note-ref>, half if bread won’t all fit at once.</note-ref>');
	m.add('Submerge each bread into the mixture, then remove, allowing the excess egg to drip off. Don’t soak the bread in the egg mixture, you don’t want it to be completely soaked through, just coated.');
	m.add('Place in pan and cook until golden brown on each side - about 1&frac12; minutes.');
	m.add('To serve, place french toast on a plate and top with the apple mixture, spooning over the syrup.');


