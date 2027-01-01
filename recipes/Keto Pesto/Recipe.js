const recipeData = {"title":"Keto Pesto","version":"3.0.0","type":"Condiment","meal":["Condiment"],"style":["Italian"],"diet":["Keto"],"hero":[],"keyword":["Fast","Simple"]}

//Version 3.0.0






{let h = new header(`Keto Pesto`);
	h.add(`It is super easy to mix up your standard Keto meals with a dash of flavor. Our Keto Rocket, Parmesan & Pine Nut Pesto packs a flavor punch to get your taste buds singing.`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','10 min');}

{let i = new info('Cook Time','5 min');}

{let s = new serving('Yield', 20, 'Serves');}

{let i = new info('Derivative',`My Keto Kitchen`);}

{let i = new ingredient();
	i.add(45, 'g pine nuts');
	i.add(1, ' clove garlic');
	i.add(66, 'g parmesan cheese','shredded');
	i.add(142, 'g rocket leaves');
	i.add(3, ' tbsp lemon juice');
	i.add(144, 'g olive oil');
	i.add(0.5, ' tsp salt');
	i.add(0.5, ' tsp pepper');
}

{let m = new method();
	m.add(`In a non-stick frying pan over low heat, gently toast the pine nuts until golden brown, then set aside to cool for 10 minutes.`);
	m.add(`Add the pine nuts, garlic and parmesan cheese into a food processor and blend on medium for 2 minutes. Add the rocket and blend for a further 2 minutes.`);
	m.add(`Scrape down the sides of the food processor, then blend on medium, slowly pouring the oil on top. Add the salt and pepper and blend for a further minute, then transfer to a jar and store in the fridge for up to 2 weeks.`);
}

{let n = new nutrition();
	n.serve = '1 tbsp';
	n.energy.cals = 115;
	n.carbs.g = 1;
	n.protein.g = 4;
	n.fat.g = 11;
	n.sfat.g = 2;
	n.chol.mg = 6;
	n.Na.mg = 184;
	n.K.mg = 52;
	n.fibre.g = 0.2;
	n.sugar.g = 0.3;
	n.vitA.IU = 250;
	n.vitC.mg = 3.3;
	n.Ca.mg = 110;
	n.Fe.mg = 0.2;
	n.show();
}


