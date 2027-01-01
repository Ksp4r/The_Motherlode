const recipeData = {"title":"Limoncello Mojito","version":"2.3.1","type":"Drink","meal":["Drink","Alcoholic"],"style":[],"diet":["Lactose Free","Vegetarian","Vegan","Gluten Free","Nut Free"],"hero":["Lemon","Vodka","Rum"],"keyword":["Fast","Simple","No Cooker"]}

//Version 2.3.1






h = new header(`Limoncello Mojito`,`Drink`);
	h.add('Refresh a classic mojito with a splash of zesty limoncello. Serve this refreshing drink in tall glasses and garnish with mint leaves.');

i = new info('Prep Time', '5 min');

i = new serving('Yield', 2, 'Serves');

i = new info('Derivative','BBC Good Food');

i = new ingredient();
	i.add(1, ' lemon','juiced');
	i.add(1, ' tbsp golden caster sugar');
	i.add(1, ' handful mint leaves');
	i.add(100, 'ml white rum');
	i.add(100, 'ml ' + lnk('Limoncello'));
	i.add(300, 'ml soda water');
	i.add('Ice','to serve');

m = new method();
	m.add('Put the lemon juice, sugar and half the mint leaves in a cocktail shaker. Bash with a cocktail muddler or the end of a rolling pin until the sugar has dissolved.');
	m.add('Pour the rum and limoncello into the shaker and add a handful of ice. Cover with the lid and shake until the outside of the shaker feels cold.');
	m.add('Fill two tall glasses with ice, then strain in the cocktail and top up with the soda water. Garnish with the remaining mint leaves to serve.');

n = new nutrition();
	n.energy.cals = 285;
	n.carbs.g = 26;
	n.sugar.g = 26;
	n.protein.g = 0.1;
	n.Na.mg = 100;
n.show();


