const recipeData = {"title":"Lemon Garlic Salmon Tray Bake","version":"3.0.0","type":"Main","meal":["Main"],"style":["Western"],"diet":[],"hero":[],"keyword":["Fast"]}

//Version 3.0.0






{let h = new header(`Lemon Garlic Salmon Tray Bake`);
	h.add(`A tasty salmon tray bake recipe that's as simple as it is healthy. Salmon infused with an assertive lemon garlic marinade cooks in just 11 minutes alongside parmesan asparagus and blistered cherry tomatoes. No stove splatter – yay!`);
	h.add(`Green beans would also work great, or thin broccolini stems (and the florets go crunchy!). Shower with parmesan and squeeze of lemon for an easy finishing touch.`);
}

if(tagStyle[0] != ''){
	let i = new info('Style');
}

{let i = new info('Prep Time','10 min');}

{let i = new info('Marinate Time','1 hr');
	i.add('optional');
}

{let i = new info('Cook Time','11 min');}

{let s = new serving('Yield', 4, 'Serves');}

{let i = new info('Derivative',`RecipeTin Eats`);}

{let i = new ingredient();
	i.add(4, ' salmon fillets','180g each, skin on/off, note 1');
}

{let i = new ingredient('Marinade:');
	i.add(1, ' tsp lemon zest');
	i.add(1, ' tbsp lemon juice');
	i.add(2, ' tbsp extra virgin olive oil');
	i.add(1, ' tsp dijon mustard','note 2');
	i.add(2, ' cloves garlic','grated on microplane, note 3');
	i.add(0.5, ' tsp cooking salt');
	i.add(0.25, ' tsp black pepper');
}

{let i = new ingredient('Vegetables <note-ref>(Optional)</note-ref>:');
	i.add(3, ' bunches asparagus','woody ends removed, note 4');
	i.add(200, 'g cherry tomatoes','or grape tomatoes');
	i.add(2, ' tsp extra virgin olive oil');
	i.add(0.25, ' tsp salt');
	i.add(0.25, ' tsp pepper');
}

{let i = new ingredient('Cooking & Serving:');
	i.add('Olive oil spray');
	i.add('Parmesan','finely grated');
	i.add('Lemon wedges / slices','optional');
	i.add('Parsley','finely chopped','optional');
	i.add('Crusty bread / toast','to serve');
}

{let m = new method();
	m.add(`Mix the marinade ingredients in a small bowl. Slather onto the top and sides of the salmon. If time permits, marinate for 1 hour.`);
	m.add(`Preheat the oven grill / broiler to 280&deg;C <note-ref> or as high as it goes</note-ref>. Place the oven shelf 20cm from the heat source.`);
	m.add(`Toss the asparagus and cherry tomatoes with olive oil, salt and pepper and spread out on a large tray. Clear space for the salmon, leaving a bit of space between each fillet. Spray the surface of the salmon with oil.`);
	m.add(`Grill / broil for 11 minutes or until the salmon is done. <note-ref>The flesh should flake and the internal temperature should reach 50&deg;C (note 5)</note-ref>`);
	m.add(`Transfer the salmon and vegetables to a plate, grate parmesan over the vegetables, squeeze lemon juice over the salmon and sprinkle with parsley. Enjoy!`);
}

{let n = new notes();
	n.add(`The skin of the salmon won't go crisp, so if this bothers you just eat the flesh off the skin. Also works perfectly with trout.`);
	n.add(`Dijon thickens the rub into a paste that sticks to the salmon.`);
	n.add(`Finely grating the garlic makes it mix into the paste better than chopping so there won't be any burnt lumps.`);
	n.add(`For the internal temperature of the salmon:`);
		n.sub(`Medium rare - pull out at 50&deg;C, which will rise to 53&deg;C after resting. This is the optimum point of juiciness and level of doneness restauraunts will cook to by default.`);
		n.sub(`Medium - pull out at 60&deg;C, which will rise to 63&deg;C after resting. A little more done and slightly less juicy.`);
	n.add(`<strong>To Freeze:</strong> Slather the salmon, then freeze in a container with space around each piece, or freeze unwrapped until the surface is hard, then wrap. Reverse to thaw. This way you won't lose any precious paste off the salmon skin. No need to marinate before freezing, that will happen as the salmon thaws.`);
	n.add(`Leftovers will keep for up to 4 days in the fridge.`);
}

{let n = new nutrition();
	n.energy.cals = 364;
	n.carbs.g = 3;
	n.protein.g = 37;
	n.fat.g = 22;
	n.sfat.g = 3;
	n.chol.mg = 99;
	n.Na.mg = 536;
	n.K.mf = 1028;
	n.fibre.g = 1;
	n.sugar.g = 2;
	n.vitA.IU = 407;
	n.vitC.mg = 14;
	n.Ca.mg = 35;
	n.Fe.mg = 2;
	n.show();
}


