const recipeData = {"title":"Almond Butter Cookies","version":"3.0.0","type":"Dessert","meal":["Dessert","Cookies"],"style":[],"diet":["Vegetarian"],"hero":["Almond"],"keyword":[]}

//Version 3.0.0

h = new header(`Almond Butter Cookies`,`Dessert`);
	h.add('These Almond Butter Cookies are made with butter and roasted ground almond. To make cookies only with butter, you need to use cold butter so that the end products are not oily.');

i = new info('Prep Time', '1 hr 20 min');
i = new info('Cook Time','45 min');
i = new serving('Yield',96, 'Cookies');
i = new info('Derivative','mykitchen101en.com');

{let i = new ingredient('');
	i.add(260, 'g blanched almonds','sliced');
	i.add(125, 'g plain flour');
	i.add(125, 'g cornstarch');
	i.add(115, 'g icing sugar');
	i.add(0.125, ' tsp fine salt');
	i.add(190, 'g cold butter','salted, diced');
	i.add(25, 'g egg');

i = new ingredient('For the Egg Wash:');
	i.add(1, ' egg yolk');
	i.add(0.5, ' tbsp plain water');
}
m = new method('');
	m.add('Preheat oven to 170&deg;C. Spread sliced almond on a baking tray, and bake for 12 minutes. Set aside to cool completely.');
	m.add('Process into ground almond using a food processor.');
	m.add('Combine plain flour, cornstarch, and icing sugar, sieve through, and mix well. Add in salt and cold butter, and rub the butter into the flour mixture. Add in ground almond, and mix well. Add in egg, and mix until combined.');
	m.add('Take out &frac12; tablespoon (about 8g) of dough, press until firm, and shape gently into a ball. Lightly flatten with palm, and place on a lined baking tray.');
	m.add('Preheat oven to 160&deg;C.');
	m.add('Top each with sliced almond.');
	m.add('Add water to egg yolk, mix well and strain through a sieve.');
	m.add('Brush the top with some egg yolk wash.');
	m.add('Bake for 30 minutes. When the baking is done, let the cookies cool in the oven for 10 minutes before removing them. Set aside to cool completely after removing from the oven. Preheat the oven to 160&deg;C again before baking the 2nd batch.');
	m.add('When completely cooled, transfer the almond butter cookies to airtight containers for storage.');

n = new nutrition();
	n.energy.cals = 51;
	n.protein.g = 1;
	n.fat.g = 4;
	n.sfat.g = 1;
	n.carbs.g = 4;
	n.sugar.g = 1;
	n.Na.mg = 16;
	n.K.mg = 30;
	n.fibre.g = 1;
	n.vitA.IU = 54;
	n.Ca.mg = 11;
	n.Fe.mg = 0.2;
n.show();



