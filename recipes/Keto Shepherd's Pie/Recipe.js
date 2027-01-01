const recipeData = {"title":"Keto Shepherd's Pie","version":"3.0.0","type":"Main","meal":["Main"],"style":["Australian","British","American"],"diet":["Keto"],"hero":["Cauliflower"],"keyword":[]}

//Version 3.0.0






{let h = new header(`Keto Shepherd's Pie`);
	h.add(`A delicious all-in-one Low Carb Shepherd’s Pie, inspired by the cooler weather. This comforting dish is loaded with lamb, vegetables and cheese – is there anything better!`);
}

if(tagStyle[0] != ''){
	let i = new info('Style');
}

{let i = new info('Cook Time','55 min');}

{let s = new serving('Yield', 8, 'Serves');}

{let i = new info('Derivative',`My Keto Kitchen`);}

{let i = new ingredient('Pie:');
	i.add(2, ' tbsp olive oil');
	i.add(1, ' medium onion','diced');
	i.add(2, ' cloves garlic','crushed');
	i.add(1, ' tbsp fresh thyme');
	i.add(1, ' tsp salt');
	i.add(907.18, 'g lamb mince');
	i.add(3, ' large tomatoes','diced');
	i.add(237, 'ml lamb stock','or beef or chicken');
	i.add(199, 'g mushrooms','sliced');
	i.add(1, ' medium zucchini','diced');
}

{let i = new ingredient('Topping:');
	i.add(794, 'g cauliflower florets');
	i.add(85, 'g butter');
	i.add(100, 'g cheddar cheese','shredded');
	i.add(2, ' egg yolks');
	i.add(1, ' tsp salt');
	i.add(0.5, ' tsp pepper');
	i.add(70, 'g cheddar cheese','shredded, to top');
}

{let m = new method('Pie:');
	m.add(`Place a large saucepan over medium-high heat. Add the oil, onion, garlic, thyme and salt and sauté until the onion begins to turn translucent.`);
	m.add(`Add the lamb mince and brown while breaking up into small pieces. Add the diced tomatoes and stock and simmer for 20 minutes.`);
	m.add(`Add the mushrooms and simmer for a further 15 minutes.`);
	m.add(`Add the zucchini and simmer for a further 5 minutes before removing from heat.`);
	m.add(`Pour the mixture into a casserole dish and set aside to cool slightly. Preheat the oven to 190&deg;C.`);
}

{let m = new method('Topping:');
	m.add(`Add water to a saucepan and bring to a boil.`);
	m.add(`Add the cauliflower and cook for 10 minutes or until tender.`);
	m.add(`Drain the cauliflower well, then return to the saucepan. Add the butter and, with a stick blender, blend into a puree. Add the cheese and blend until melted and mixed through.`);
	m.add(`Add the egg yolks, salt and pepper and blend well.`);
	m.add(`Spoon the mash over the pie mixture and spread evenly.`);
	m.add(`Top the mash with cheddar cheese and bake for 20 - 25 minutes until the cheese is browned. Remove from the oven and serve.`);
}

{let n = new nutrition();
	n.serve = '250g';
	n.energy.cal = 568;
	n.carbs.g = 8;
	n.protein.g = 27;
	n.fat.g = 47;
	n.sfat.g = 22;
	n.chol.mg = 176;
	n.Na.mg = 932;
	n.K.mg = 687;
	n.fibre.g = 2;
	n.sugar.g = 3;
	n.vitA.IU = 720;
	n.vitC.mg = 56.3;
	n.Ca.mg = 214;
	n.Fe.mg = 2.7;
	n.show();
}


