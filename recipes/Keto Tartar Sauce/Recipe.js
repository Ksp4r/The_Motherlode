const recipeData = {"title":"Keto Tartar Sauce","version":"2.4.0","type":"Condiment","meal":["Condiment"],"style":["French"],"diet":["Keto","Low Carb"],"hero":[],"keyword":["Fast","Simple","No Cooker"]}

//Version 2.4.0






h = new header(`Keto Tartar Sauce`);
	h.add(`Our Keto Tartare Sauce recipe is nothing short of amazing. It's fresh, zesty and creamy with a little crunch thanks to the pickles!`);

new info('Style');

new info('Cook Time', '10 min');

new serving('Yield', 20, 'Serves');

new info('Derivative',`My Keto Kitchen`);

i = new ingredient();
	i.add(`1 cup ${lnk('Keto Mayonnaise')}`);
	i.add(1, ' tbsp lemon juice');
	i.add(1, ' lemon','zested');
	i.add(1, ' medium dill pickle','finely chopped');
	i.add(1, ' tbsp parsley','finely chopped');
	i.add(2, ' tsp dill','finely chopped');
	i.add(6, ' capers','finely chopped');
	i.add(1, ' pinch pepper');
	i.add('Salt','to taste');

m = new method();
	m.add(`Place all the ingredients into a small bowl and mix well, then set aside for 30 minutes while the flavours infuse.`);

n = new notes();
	n.add(`Keeps in the fridge for up to 1 week. Not suitable for freezing.`);

n = new nutrition();
	n.serve = '15g';
	n.energy.cals = 77;
	n.carbs.g = 1;
	n.protein.g = 1;
	n.fat.g = 8;
	n.sfat.g = 1;
	n.chol.mg = 5;
	n.Na.mg = 104;
	n.K.mg = 5;
	n.fibre.g = 1;
	n.sugar.g = 1;
	n.vitA.IU = 300;
	n.vitC.mg = 0.6;
	n.Ca.mg = 2;
	n.Fe.mg = 0.1;
	n.show();


