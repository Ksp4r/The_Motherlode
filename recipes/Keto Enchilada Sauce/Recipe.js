const recipeData = {"title":"Keto Enchilada Sauce","version":"3.0.0","type":"Condiment","meal":["Condiment"],"style":["Mexican"],"diet":["Keto"],"hero":[],"keyword":["Fast"]}

//Version 3.0.0






{let h = new header(`Keto Enchilada Sauce`);
	h.add(`Our Low Carb Enchilada Sauce is much higher in fat than supermarket sauces, and much tastier. It is a mild sauce, perfect for children, and easily made hotter by adding additional Cayenne or fresh chilies.
`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','5 min');}

{let i = new info('Cook Time','10 min');}

{let s = new serving('Yield', 8, 'Serves');}

{let i = new info('Derivative',`My Keto Kitchen`);}

{let i = new ingredient();
	i.add(75, 'g salted butter');
	i.add(3, ' tsp ground cumin');
	i.add(2, ' tsp dried oregano');
	i.add(2, ' tsp ground coriander');
	i.add(2, ' tsp onion powder');
	i.add(0.25, ' tsp ground cayenne pepper');
	i.add(0.5, ' small brown onion','diced');
	i.add(340, 'g tomato puree');
	i.add(0.5, ' tsp salt');
	i.add(0.5, ' tsp pepper');
}

{let m = new method();
	m.add(`Place the butter in a saucepan over medium heat. Add the diced onion and sauté until caramelised.`);
	m.add(`Add the remaining ingredients, except the tomato puree, and sauté for 3 minutes, or until fragrant.`);
	m.add(`Add the tomato puree and stir well, then simmer for 5 minutes to infuse the spices and season to taste. <note-ref>To make the sauce thinner, add a little water.</note-ref>`);
	m.add(`Use immediately, or cool for 30 minutes before pouring into a heatproof jas and storing in the fridge for up to 2 weeks.`);
}

{let n = new nutrition();
	n.serve = '55g';
	n.energy.cals = 72;
	n.carbs.g = 5;
	n.protein.g = 1;
	n.fat.g = 8;
	n.sfat.g = 5;
	n.chol.mg = 20;
	n.Na.mg = 202;
	n.K.mg = 233;
	n.fibre.g = 1;
	n.sugar.g = 2;
	n.vitA.IU = 497;
	n.vitB6.ug = 73;
	n.vitC.mg = 5.9;
	n.vitE.mg = 1;
	n.vitK.ug = 5.9;
	n.Ca.mg = 30;
	n.Fe.mg = 1.6;
	n.show();
}


