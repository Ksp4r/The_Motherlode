const recipeData = {"title":"Keto Garlic Sauce","version":"3.0.0","type":"Condiment","meal":["Condiment"],"style":["Turkish","Lebanese"],"diet":["Keto"],"hero":["Yoghurt"],"keyword":["Fast","No Cooker"]}

//Version 3.0.0






{let h = new header(`Keto Garlic Sauce`);
	h.add(`Our delicious Keto Garlic Sauce is the perfect condiment for our Chicken Doner Kebab. It’s tangy, garlicky and makes a great dipping sauce.`);
}

{let i = new info('Style');}

{let i = new info('Infusing Time','5 min');}

{let s = new serving('Yield', 16, 'Serves');}

{let i = new info('Derivative',`My Keto Kitchen`);}

{let i = new ingredient();
	i.add(142, 'g Greek yoghurt','full fat');
	i.add(28, 'g sour cream');
	i.add(3, ' cloves garlic','finely chopped');
	i.add(1, ' tbsp lemon juice');
	i.add(2, ' tsp mint','finely chopped');
	i.add(0.5, ' tsp salt');
	i.add(1, ' pinch white pepper');
}

{let m = new method();
	m.add(`Place all the ingredients in a small bowl and mix well.`);
}

{let n = new nutrition();
	n.serve = '15g';
	n.energy.cals = 20;
	n.carbs.g = 1;
	n.protein.g = 1;
	n.fat.g = 2;
	n.sfat.g = 1;
	n.chol.mg = 2;
	n.Na.mg = 84;
	n.K.mg = 21;
	n.sugar.g = 1;
	n.vitA.IU = 25;
	n.vitC.mg = 0.6;
	n.Ca.mg = 16;
	n.show();
}


