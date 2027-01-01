const recipeData = {"title":"Greek Easter Cookies","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Greek Easter Cookies`,`Dessert`);
	
i = new info('Prep Time','35 min');
	
i = new info('Cook Time', '1 hr 15 min');
	
i = new serving('Yield', 45, 'Cookies');
	
i = new info('Derivative','Akis Petretzikis');
	
i = new ingredient('');
	i.add(300, 'g butter','room temperature');
	i.add(250, 'g sugar');
	i.add(2, ' egg yolks');
	i.add(110, 'ml milk');
	i.add(200, 'g orange juice');
	i.add(1, ' tbsp brandy');
	i.add(1, ' tsp vanilla extract');
	i.add(2, ' oranges','zested');
	i.add(900, 'g plain flour');
	i.add(1, ' tsp baking powder');
	i.add(1, ' tsp bicarb soda');
	i.add(1, ' pinch salt');
	i.add(1, ' egg yolk','diluted in water, for egg wash');
	
m = new method('');
	m.add('Preheat oven to 180&deg;C (fan forced). In a mixer’s bowl add the butter and sugar and beat with the paddle attachment at high speed for 3 - 4 minutes, or until fluffy.');
	m.add('Add the egg yolks and beat until homogenized.');
	m.add('Add the milk, orange juice, brandy, vanilla, orange zest, and 2 tablespoons of the flour. Beat at low speed for 1 minute.');
	m.add('In a bowl add the rest of the flour, baking powder, baking soda and salt and mix. Transfer to the mixer’s bowl and beat for 10-15 seconds at low speed.');
	m.add('Place the dough on your working surface and shape 30g cookies, in any pattern you like. Transfer to baking pans lined with baking paper.');
	m.add('Brush the egg wash over the cookies and bake each baking pan separately, for 20-25 minutes.');
	
n = new nutrition();
	n.serve = '1 cookie';
	n.energy.cals = 138;
	n.fat.g = 5.8;
	n.sfat.g = 3.4;
	n.carbs.g = 19;
	n.sugar.g = 5.5;
	n.rotien = 2.2;
	n.fibre.g = 0.7;
	n.Na.mg = 90;
n.show();
	


