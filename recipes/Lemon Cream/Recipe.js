const recipeData = {"title":"Lemon Cream","version":"2.4.0","type":"Dessert","meal":["Dessert"],"style":["Greek"],"diet":["Vegetarian","Nut Free","Gluten Free"],"hero":["Lemon"],"keyword":[]}

//Version 2.4.0






h = new header(`Lemon Cream`,`Dessert`);
	h.add('A light and silky lemon cream that’s very refreshing and so flavorful! Just like a lemon curd, but made with milk!');

i = new info('Style','Greek');

i = new info('Cook Time','20 min');

i = new info('Set Time', '5 hrs');

i = new serving('Yield',6 , 'Bowls');

i = new info('Derivative','Real Greek Recipes');

i = new ingredient();
	i.add(4, ' lemons','zested');
	i.add(280, 'ml lemon juice');
	i.add(250, 'g sugar');
	i.add(4, ' medium eggs');
	i.add(60, 'g cornflour');
	i.add(1000, 'ml milk');
	i.add(100, 'g butter');

m = new method();
	m.add('In a small mixing bowl, Whisk together the cornflour and eggs.');
	m.add('Add milk to a saucepan and heat until steamy hot, then remove from heat and set aside.');
	m.add('To a small cooking pot over medium heat, add the lemon zest, lemon juice and sugar andBring to a simmer. Stir constantly with a whisk until the sugar completely dissolves, then remove from heat.');
	m.add('Start pouring the lemon hot lemon juice into the cornflour mixture very slowly while stirring constantly with a whisk. <note-ref>Cornflour tends to sink to the bottom of the bowl, so give it a good stir first.</note-ref> Once all added and incorporated, tranfer back to the pot.');
	m.add('Pour in the hot milk and cook over medium heat, stirring with the whisk, until the cream thickens. Once the mixture reaches a yoghurt consistancy, remove from heat and transfer the cream to small bowls or jars of your preference.');
	m.add('Let the cream reach room temperature and then let set in the fridge for 4 - 5 hours.');
	m.add('Serve with vanilla or cinnamon biscuits, fresh strawberries or other red fruit, or keep it simple and serve as is!');

n = new nutrition();
	n.serve = '1 bowl';
	n.energy.cals = 463;
	n.carbs.g = 59;
	n.protein.g = 9;
	n.fat.g = 22;
	n.sfat.g = 13;
	n.chol.mg = 162;
	n.Na.mg = 234;
	n.K.mg = 267;
	n.fibre.g = 1;
	n.sugar.g = 50;
	n.vitA.IU = 845;
	n.vitC.mg = 1;
	n.Ca.mg = 210;
	n.Fe.mg = 1;
n.show();


