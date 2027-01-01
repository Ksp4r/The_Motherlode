const recipeData = {"title":"Mexican Spring Rolls","version":"2.3.1","type":"Side","meal":["Side"],"style":["Mexican"],"diet":["Nut Free"],"hero":["Pork Carnitas"],"keyword":["Fast"]}

//Version 2.3.1






h = new header(`Mexican Spring Rolls`,`Side`);
	h.add('These Mexican spring rolls are so scrumptious you should make a double batch! Made healthier by baking, and stuffed full of the flavours of Mexico. I made this using ' + lnk('Pork Carnitas') + ' because this recipe is part of a series using leftovers. But you can substitute with shredded or diced chicken or beef.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 12,  'Rolls');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(12, ' spring roll wrappers','or 16 egg roll wrappers, defrosted, note 1');
	i.add('Olive oil spray');
	i.add(lnk('Enchilada Sauce'),'for dipping, note 2');

i = new ingredient('Filling:');
	i.add(1, ' cup ' + lnk('Pork Carnitas'),'packed, note 3');
	i.add(0.75, ' cup grated cheese','any good melting cheese');
	i.add(0.5, ' cup canned corn kernels');
	i.add(0.75, ' cup canned black beans');
	i.add(0.5, ' cup red capsicum','diced');
	i.add(0.25, ' cup coriander leaves');
	i.add(0.25, ' tsp paprika');
	i.add(0.25, ' tsp cumin');
	i.add(0.5, ' tsp onion powder');
	i.add(0.5, ' tsp salt');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Combine the filling ingredients and mix well.');
	m.add('Place a wrapper diagonally in front of you. Place &frac14; cup of the filling on the bottom half of the wrapper and shape into a log. <note-ref>If you are using egg roll wrappers, use 3 tbsp per wrapper.</note-ref>');
	m.add('Roll up the wrapper to halfway, then fold in the left and right sides, then roll to the end, using a little water to seal.');
	m.add('Spray the spring rolls lightly, then turn each spring roll and lightly spray the other side.');
	m.add('Bake for 30 minutes, turning once, until golden. Serve with Enchilada Sauce.');

n = new notes();
	n.add('Spring roll wrappers are typically 22cm wide whereas egg roll wrappers are slightly smaller, around 15cm. So if you are using egg roll wrappers, you will need more wrappers.');
	n.add('You can use store bought enchilada sauce, but I really do recommend making your own. My easy classic ' + lnk('Enchilada Sauce') + ' only takes 10 minutes to make and is so much better than store bought.');
	n.add('This recipe is made using leftover Pork Carnitas because it is part of an ongoing series of recipes made using leftover pulled pork. However, you can substitute with any other shredded or diced meat, such as chicken, beef or turkey.');

n = new nutrition();
	n.serve = 62;
	n.energy.cals = 142;
	n.fat.g = 3.7;
	n.sfat.g = 1.9;
	n.chol.mg = 18;
	n.Na.mg = 393;
	n.K.mg = 223;
	n.carbs.g = 19.1;
	n.fibre.g = 2.3;
	n.sugar.g = 4.4;
	n.protein.g = 8.7;
	n.vitA.IU = 250;
	n.vitC.mg = 74;
	n.Ca.mg = 70;
	n.Fe.mg = 1.4;
n.show();


