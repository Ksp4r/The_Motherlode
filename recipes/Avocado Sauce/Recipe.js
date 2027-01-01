const recipeData = {"title":"Avocado Sauce","version":"2.3.1","type":"Condiment","meal":["Condiment","Sauce"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Avocado"],"keyword":["No Cooker"]}

//Version 2.3.1






h = new header(`Avocado Sauce`,`Condiment`);
	h.add('A terrific bright sauce with natural richness from avocado! Use for dipping and dolloping for all things Mexican - quesadillas, nachos, tacos, burritos - or for chips, crackers, vegetable sticks. ');

i = new info('Prep Time', '5 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(1, ' large ripe avocado');
	i.add(1/3, ' cup sour cream / yoghurt');
	i.add(0.5, ' clove garlic');
	i.add(0.5, ' lemon','juiced');
	i.add(2, ' tbsp olive oil');
	i.add(0.5, ' cup coriander / cilantro','packed, roughly chopped');
	i.add('Salt and pepper','to taste');

m = new method('');
	m.add('Combine all ingredients in a food processor, blend until very smooth. Use water to adjust consistency as required.');
	m.add('Adjust lemon or lime as required. Should have a bit of tang if intended to be paired with rich, bold flavoured food like Mexican food.');

n = new notes();
	n.add('Keeps for 4 days in an airtight container - and stays green!');

n = new nutrition();
	n.energy.cals = 83;
	n.protein.g = 0.8;
	n.fat.g = 8.2;
	n.sfat.g = 2.1;
	n.chol.mg = 7.5;
	n.carbs.g = 2.7;
	n.sugar.g = 0.5;
	n.fibre.g = 1.6;
	n.Fe.v = '0.9% ';
	n.Na.mg = 55;
	n.K.mg = 132;
	n.Ca.v = '1.6% ';
	n.vitA.v = '1.8% ';
	n.vitC.v = '3.6% ';
n.show();



