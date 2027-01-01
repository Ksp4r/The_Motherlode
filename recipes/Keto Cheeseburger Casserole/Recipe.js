const recipeData = {"title":"Keto Cheeseburger Casserole","version":"3.0.0","type":"Main","meal":["Main"],"style":["American"],"diet":["Keto"],"hero":["Beef Mince"],"keyword":["Fast"]}

//Version 3.0.0






{let h = new header(`Keto Cheeseburger Casserole`);
	h.add(`Our Cheeseburger Casserole is loaded with bacon, pickles, mustard, and cheddar cheese – just like a burger without the bun. It’s great for dinner with leftovers for lunch.`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','10 min');}

{let i = new info('Cook Time','30 min');}

{let s = new serving('Yield', 6, 'Serves');}

{let i = new info('Derivative',`My Keto kitchen`);}

{let i = new ingredient();
	i.add(1, ' tsp olive oil');
	i.add(450, 'g beef mince');
	i.add(0.5, ' tsp salt');
	i.add(0.25, ' tsp ground white pepper');
	i.add(140, 'g bacon','diced');
	i.add(1, ' small onion','diced');
	i.add(2, ' dill pickles','diced');
	i.add(0.25, ' cup tomato ketchup','sugar free');
	i.add(0.25, ' cup yellow mustard');
	i.add(0.25, ` cup ${lnk('Keto Mayonnaise')}`);
	i.add(2, ' tbsp Worcestershire sauce');
	i.add(1, ' tsp garlic powder');
	i.add(1, ' cup cheddar cheese','shredded');
	i.add(3, ' large eggs');
	i.add(0.25, ' cup thickened cream');
}

{let m = new method();
	m.add(`Preheat the oven to 190&deg;C.`);
	m.add(`Place a large saucepan over high heat and add the oil, beef, salt and pepper. Break up the beef and cook until browned, then remove from heat.`);
	m.add(`Place the bacon in a non-stick pan over high heat and sauté until crisp. Drain off the fat and add the bacon to the beef mixture.`);
	m.add(`Add the onion, pickels, ketchup, mustard, mayonnaise, Worcestershire sauce, garlic powder and half the cheddar into the beef mixture and mix well, then transfer to a casserole dish.`);
	m.add(`In a bowl, whisk together the eggs and cream, then pour over the beef mixture. Top with the remaining cheddar and bake for 30 minutes.`);
}

{let n = new notes();
	n.add(`Olive oil can be substituted for Lard, grass-fed tallow or a knob of butter.`);
	n.add(`The best beef mince is the highest fat version, which is also the cheapest. Avoid lean beef mince.`);
	n.add(`Iodised salt is best as it has extra health benefits, tastes the same and helps thyroid function.`);
	n.add(`Keeps in the fridge for up to 4 days, or in the freezer for up to 3 months.`);
}

{let n = new nutrition();
	n.serve = '200g';
	n.energy.cals = 534;
	n.carbs.g = 5;
	n.protein.g = 25;
	n.fat.g = 45;
	n.sfat.g = 17;
	n.chol.mg = 212;
	n.Na.mg = 987;
	n.K.mg = 418;
	n.fibre.g = 1;
	n.sugar.g = 2;
	n.vitA.IU = 536;
	n.vitC.mg = 2;
	n.Ca.mg = 196;
	n.Fe.mg = 3;
	n.show();
}


