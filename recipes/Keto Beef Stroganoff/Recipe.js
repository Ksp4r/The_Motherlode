const recipeData = {"title":"Keto Beef Stroganoff","version":"3.0.0","type":"Main","meal":["Main"],"style":["Russian"],"diet":["Keto"],"hero":["Beef Brisket"],"keyword":[]}

//Version 3.0.0






{let h = new header(`Keto Beef Stroganoff`);
	h.add(`This delicious keto beef stroganoff recipe is super low-carb and budget friendly. This stroganoff is so easy that you can make the best dinner with some very simple ingredients, it also freezes and is great for meal prep too!`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','15 min');}

{let i = new info('Cook Time','2 hrs');}

{let s = new serving('Yield', 12, 'Serves');}

{let i = new info('Derivative',`My Keto Kitchen`);}

{let i = new ingredient();
	i.add(0.25, ' cup olive oil');
	i.add(1, ' small onion','diced');
	i.add(2, ' cloves garlic','crushed');
	i.add(2, ' tsp dried thyme');
	i.add(1300, 'g beef brisket','thinly sliced');
	i.add(2, ' tsp salt');
	i.add(1, ' tsp ground pepper');
	i.add(0.25, ' cup tomato paste');
	i.add(0.25, ' cup red wine vinegar');
	i.add(2, ' cup beef stock');
	i.add(450, 'g mushrooms','sliced');
	i.add(1, ' cup sour cream');
}

{let m = new method();
	m.add(`In a large saucepan over high heat, add the oil, onion, garlic and thyme and sauté until the onion turns translucent. Add the beef, salt and pepper and sauté until browned.`);
	m.add(`Add the tomato paste and cook for 5 minutes.`);
	m.add(`Add the vinegar and stir well. Allow to cook for 5 minutes.`);
	m.add(`Add the beef stock and simmer, uncovered, for 1 hour.`);
	m.add(`Add the mushrooms and simmer for a further 1 hour.`);
	m.add(`Remove from heat and stir through the sour cream. Season to taste with salt and pepper.`);
	m.add(`Serve immediately with a side of ${lnk('Keto Cauliflower Mash')}`);
}

{let n = new nutrition();
	n.serve = '225g';
	n.energy.cals = 482;
	n.carbs.g = 3;
	n.protein.g = 30;
	n.fat.g = 38;
	n.sfat.g = 15;
	n.chol.mg = 119;
	n.Na.mg = 431;
	n.K.mg = 452;
	n.fibre.g = 1;
	n.sugar.g = 2;
	n.vitA.IU = 200;
	n.vitC.mg = 3.3;
	n.Ca.mg = 30;
	n.Fe.mg = 3.2;
	n.show();
}


