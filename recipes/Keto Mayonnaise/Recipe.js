const recipeData = {"title":"Keto Mayonnaise","version":"2.4.0","type":"Condiment","meal":["Condiment"],"style":["French"],"diet":["Keto","Low Carb","Vegetarian"],"hero":["Egg"],"keyword":["Fast","Simple","No Cooker"]}

//Version 2.4.0






h = new header(`Keto Mayonnaise`);
	h.add(`This homemade keto mayonnaise recipe is a whole egg version that's low-carb and gluten-free. Perfect with meat dishes and as a base for other low-carb sauces.`);

new info('Style');

new info('Prep Time', '15 min');

new info('Cook Time', '1 min');

new serving('Yield', 42, 'Serves');

new info('Derivative',`My Keto Kitchen`);

i = new ingredient();
	i.add(2, ' large eggs');
	i.add(2, ' tbsp dijon mustard');
	i.add(198, 'g macadamia oil');
	i.add(567, 'g light extra virgin olive oil');
	i.add(0.25, ' tsp salt');
	i.add(0.25, ' tsp pepper');
	i.add(1, ' tbsp white vinegar','optional, for thinning');

m = new method();
	m.add(`Place the eggs and mustard into a food processor and blend on medium speed for 3 minutes until well combined.`);
	m.add(`Place the oils into a measuring jug and slowly pour into the food processor while running. <note-ref>pouring the oil too quickly can cause the mayonnaise to split.</note-ref>`);
	m.add(`Add the salt and pepper, and if the mayonnaise is too thick, add the vinegar to thin it out.`);

n = new notes();
	n.add(`Keeps in the fridge for up to 3 weeks.`);

n = new nutrition();
	n.serve = '20g';
	n.energy.cals = 164;
	n.carbs.g = 0.1;
	n.protein.g = 0.3;
	n.fat.g = 18;
	n.sfat = 3;
	n.chol.mg = 10;
	n.Na.mg = 23;
	n.K.mg = 5;
	n.fibre.mg = 20;
	n.sugar.mg = 40;
	n.vitA.IU = 10;
	n.C1.mg = 1;
	n.Fe.mg = 0.2;
	n.show();


