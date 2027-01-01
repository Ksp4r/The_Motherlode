const recipeData = {"title":"Lamb & Lentil Rice Pilaf","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Lamb & Lentil Rice Pilaf`,`Main`);
	h.add('Coriander, cumin and cinnamon is a classic Middle Eastern spice combination that goes fabulously with lamb. It also works very well with beef. I swap between using spinach and silverbeet (chard) for this recipe because sometimes one is better value than the other, so I’ve included directions for both as they are slightly different (because spinach leaves are more delicate). I serve this with a side of fresh sliced tomatoes (without dressing) to make a complete meal. The clean flavours of the tomato are a perfect contrast to the aromatic rice.');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(400, 'g lamb mince');
	i.add(1, ' brown / white / yellow onion','diced');
	i.add(6, ' cups spinach / silverbeet','loosely packed, roughly chopped, note 1');
	i.add(1, ' cup rice','basmati preferred, note 2');
	i.add(1.5, ' cups water','note 2');
	i.add(2, ' cloves garlic','minced');
	i.add(2, ' tbsp olive oil');
	i.add(400, 'g lentils','cooked and drained, note 3');

i = new ingredient('Spice Mix:');
	i.add(2, ' tsp coriander');
	i.add(2.5, ' tsp cumin');
	i.add(0.5, ' tsp cinnamon');
	i.add(0.5, ' tsp chilli powder','optional, or cayenne pepper or other hot chilli powder (not American chilli powder)');
	i.add(1.5, ' tsp salt');
	i.add(0.5, ' tsp black pepper');
	i.add(1, ' tsp sugar');

i = new ingredient('To Serve:');
	i.add(3, ' tomatoes','thinly sliced');
	i.add('Fried Asian shallots','optional, note 4');
	i.add('Parsley leaves','optional');

m = new method('');
	m.add('Heat oil in a large pot over medium high heat. Add garlic and onion. Sauté for 2 to 3 minutes until golden and translucent.');
	m.add('Turn up heat to high and add lamb. Use spatula to break mince up and cook until browned.');
	m.add('Add Spice Mix and cook for 30 seconds until spices are fragrant and mixed through the mince.');
	m.add('If using silverbeet, add half the silverbeet into the pan and sauté for 15 seconds until starting to wilt. <note-ref>If using spinach, do not add any at this stage.</note-ref>');
	m.add('Add rice, water and lentils and stir. Bring to simmer, then put lid on and turn down heat to medium low.');
	m.add('Cook for 10 to 12 minutes until water is absorbed.');
	m.add('Remove pot from heat, take lid off and quickly spread the remaining silverbeet or all the spinach on top of the rice, then put the lid back on.');
	m.add('Rest rice for 10 minutes. Remove lid, stir through silverbeet / spinach and fluff up the rice.');
	m.add('Spoon rice into serving dish, top with Fried Asian Shallots and parsley. Serve the sliced tomatoes on the side.');

n = new notes();
	n.add('If using silverbeet (chard), tear the green leaves off the thick part of the white stems. The thinner part towards the leafy end are fine to include - the thick part is too thick and will still be crunchy unless you dice it up pretty finely.');
	n.add(' The best substitute for basmati rice is long grain rice, followed by medium grain rice then short grain rice. This recipe is NOT suitable for arborio (risotto) rice.');
	n.write('Check your rice to determine quantity of water required as it may differ. You want the amount of water required for the absorption method. For most rice brands, it is 1 cup of rice with 1 1/2 cups of water.');
	n.add('I used canned lentils and they are already cooked. So if you make this with dried lentils, cook them separately first then drain, then use per the recipe.');
	n.add('I’ve repeatedly professed my addiction to fried Asian crunchy shallots. Little slices of shallots that have been deep fried and perfectly seasoned. They are like Asian croutons. They are brilliant on many dishes (including many non Asian dishes) to bring a little burst of salty texture to a dish. They are now readily available in the Asian section of most large grocery stores. They go particularly well with Middle Eastern dishes which often have deep fried onion slices as garnishes on recipes.');
	n.add('If you want to add extra vegetables, non watery vegetables like carrots and peas are easy to incorporate, just add them with the rice. For watery vegetables like zucchinis, you need to dice (or grate), then sauté them separately. Once sautéed, set aside, proceed with the recipe then add to the pot along with the rice. The reason is that the pot will be too crowded if you try to sauté it with the other ingredients. And you must sauté watery vegetables otherwise there will be too much liquid when cooking the rice.');

n = new nutrition();
	n.serve = 337;
	n.energy.cals = 404;
	n.fat.g = 9.8;
	n.sfat.g = 2.6;
	n.chol.mg = 72;
	n.Na.mg = 906;
	n.K.mg = 746;
	n.carbs.g = 46.5;
	n.fibre.g = 4.9;
	n.sugar.g = 3.9;
	n.protein.g = 31.1;
	n.vitA.IU = 4000;
	n.vitC.mg = 33.8;
	n.Ca.mg = 80;
	n.Fe.mg = 8.1;
n.show();


