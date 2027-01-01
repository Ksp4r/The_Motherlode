const recipeData = {"title":"Caramilk Rocky Road","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":["Chocolate"],"keyword":[]}

//Version 3.0.0






new header(`Caramilk Rocky Road`,`Dessert`,`Caramilk rocky road is the perfect homemade treat - filled with marshmallows, Maltesers and roasted almonds. A lovely treat to gift!`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '2 hrs');

i = new serving('Yield', 24, 'Pieces');

i = new info('Derivative', 'Vanya Insull');

i = new ingredient('');
	i.add(360, 'g Caramilk chocolate');
	i.add(100, 'g roasted almonds');
	i.add(100, 'g white marshmallows');
	i.add(100, 'g Maltesers');


m = new method('');
	m.add('Line a 20 x 20cm tray with baking paper. Melt the Caramilk chocolate in a double boiler.');
	m.add('Pour in the almonds, marshmallows and Maltesers then mix together with the chocolate. Pour the mixture into the tray, pushing right to the edges.');
	m.add('Chill in the fridge for at least 2 hours or until set. ');
	m.add('Remove from the fridge 20 minutes before cutting into bite sized pieces.');

n = new nutrition();
	n.energy.cals = 140;
	n.protein.g = 2;
	n.fat.g = 8;
	n.sfat.g = 4;
	n.chol.mg = 4;
	n.carbs.g = 16;
	n.sugar.g = 12;
	n.fibre.g = 1;
	n.Na.mg = 40;
n.show();



