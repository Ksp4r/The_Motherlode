const recipeData = {"title":"Fruitcake Cookies","version":"2.3.1","type":"Dessert","meal":["Dessert","Cookies","Snack"],"style":[],"diet":["Vegetarian"],"hero":["Candied Fruit"],"keyword":["Simple"]}

//Version 2.3.1






h = new header(`Fruitcake Cookies`,`Dessert`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time','25 min');

i = new serving('Yield', 48, 'Cookies');

i = new info('Derivative','Stacey Little');

i = new ingredient();
	i.add(113, 'g unsalted butter','room temperature');
	i.add(0.75, ' cup sugar');
	i.add(1, ' large egg');
	i.add(1, ' tsp vanilla extract');
	i.add(0.5, ' tsp almond extract');
	i.add(0.25, ' tsp lemon extract');
	i.add(1.5, ' cups plain flour');
	i.add(0.5, ' tsp salt');
	i.add(0.5, ' tsp bi-carb soda');
	i.add(1, ' cup candied pineapple','diced');
	i.add(1, ' cup candied red cherries','diced');
	i.add(1, ' cup candied green cherries','diced');
	i.add(1, ' cup pecans','coarsely chopped');

m = new method();
	m.add('Preheat the oven to 150&deg;C. Line a cookie sheet with a silicone mat or baking paper.');
	m.add('Use a mixer to cream the butter and sugar together until fluffy. Add the egg, vanilla extract, almond extract, and lemon extract and mix well.');
	m.add('In another bowl, whisk together the flour, salt, and bi-carb soda. Gradually add the flour mixture to the butter mixture and mix well. Fold in the candied fruit and pecans.');
	m.add('Drop the dough in heaped tablespoons onto the prepared cookie sheet about 7.5 - 10cm apart. Bake for 20 - 25 minutes or until just golden brown. Allow to cool for about 5 minutes on the baking sheet before transferring to a wire rack to cool completely. Store in an airtight container for a few days or in the refrigerator for longer. Cookies can be wrapped tightly and frozen for a few months.');

n = new notes();
	n.add('If you find the cookies spread too much for your liking, a 30 minute rest in the fridge will help. Just keep the dough chilled until you scoop it out onto the cookie sheet.');
	n.add('User Comments:');
		n.sub('This is exactly how I’ve been making these cookies for 20+ years except for one important ingredient…the Bourbon! I only add a little but the flavor enhancement is unbeatable.');
			n.sublist.setAttribute('class','quote');


