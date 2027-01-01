const recipeData = {"title":"Keto Dukkah","version":"3.0.0","type":"Condiment","meal":["Condiment"],"style":["Egyptian","Middle Eastern"],"diet":["Keto","Vegan","Gluten Free"],"hero":[],"keyword":["Fast"]}

//Version 3.0.0






{let h = new header(`Keto Dukkah`);
	h.add(`This keto vegan Dukkah is a low carb version of the original Egyptian condiment. It's gluten-free too!`);
}

{let i = new info('Style');}

{let i = new info('Cook Time','15 min');}

{let s = new serving('Yield', 25, 'Tbsp');}

{let i = new info('Derivative',`My Keto Kitchen`);}

{let i = new ingredient();
	i.add(134, 'g raw macadamia nuts');
	i.add(75, 'g sesame seeds');
	i.add(2, ' tbsp whole coriander seeds');
	i.add(2, ' tbsp whole cumin seeds');
	i.add(1, ' tsp fennel seeds');
	i.add(1, ' tsp ground pepper');
	i.add(1, ' tsp sea salt flakes');
}

{let m = new method();
	m.add(`Preheat the oven to 175&deg;C. Place the macadamia nuts on a lined baking dish and roast for 10 minutes, or until brown.`);
	m.add(`Place the sesame seeds, coriander seeds, cumin seeds and fennel seeds on a lined baking dish and roast for 10 - 15 minutes, until golden and fragrant. <note-ref>Give the mixture a stir every 5 minutes to prevent burning.</note-ref> Allow 10 minutes for everything to cool.`);
	m.add(`Place all the ingredients in a food processor and pulse until the nuts have broken down into chunks. Spoon the mixture into a dry, airtight container and store in the pantry.`);
}

{let n = new nutrition();
	n.serve = '1 tbsp';
	n.energy.cals = 93;
	n.carbs.g = 3;
	n.protein.g = 2;
	n.fat.g = 9;
	n.sfat.g = 1;
	n.Na.mg = 105;
	n.K.mg = 88;
	n.fibre.g = 2;
	n.sugar.g = 0.4;
	n.vitA.IU = 201;
	n.vitC.mg = 0.8;
	Ca.mg = 30;
	n.Fe.mg = 1.4;
	n.show();
}


