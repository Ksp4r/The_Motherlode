const recipeData = {"title":"Pork Carnitas Enchiladas","version":"2.3.1","type":"Main","meal":["Main"],"style":["Mexican"],"diet":["Nut Free"],"hero":["Pork Carnitas"],"keyword":["Fast"]}
//Version 2.3.1

h = new header(`Pork Carnitas Enchiladas`,`Main`);
	h.add('Using leftover ' + lnk('Pork Carnitas') + ' or other shredded meat, it takes a mere 15 minutes to assemble this dish to pop into the oven, making this a sensational mid week meal! Note that the Pork Carnitas used in this recipe is already seasoned and flavoured so if you substitute with an unseasoned meat then please refer to the notes for seasonings to add to the filling mixture.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','25 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(2, ' cups ' + lnk('Pork Carnitas'),'or other shredded meat (note 1)');
	i.add(1, ' tbsp olive oil');
	i.add(1, ' cup tinned black beans','or red kidney beans, drained');
	i.add(400, 'g corn kernels','drained');
	i.add(0.5, ' + 1&frac12; cups shredded cheese','any good melting cheese, separated');
	i.add(8, ' tortillas');
	i.add(750, 'ml ' + lnk('Enchilada Sauce'),'or store bought');

m = new method();
	m.add('Preheat the oven to 180&deg;C.');
	m.add('Heat the olive oil in a pan over high heat. Add the pork carnitas and cook for 1&frac12; minutes until the bottom is nicely browned. <note-ref>Do not turn, just make the bottom crispyto keep the pulled pork as moist as possible.</note-ref> Remove the pulled pork into a bowl. <note-ref>It does not matter if the top isn’t heated through, it will heat in the oven.</note-ref>');
	m.add('Add the corn, black beans, &frac12; cup of enchilada sauce and &frac12; cup cheese into the bowl and mix to combine.');
	m.add('Spread &frac12; cup of Enchilada Sauce on the bottom of a baking dish.');
	m.add('Roll the meat mixture up in the tortillas and place them in the baking dish. Pour over the remaining sauce and bake for 10 minutes');
	m.add('Remove from the oven, scatter the remaining cheese on top and bake for a further 10 - 15 minutes until the cheese is bubbling and golden.');
	m.add('Let stand for 5 minutes before serving.');

n = new notes();
	n.add('If you are substituting the Pork Carnitas with another meat that is not seasoned, add the following to the Enchilada filling mix: ');
		n.sub('1 tsp salt (check for seasoning by tasting it)');
		n.sub('black pepper')
		n.sub('1 tsp cumin');
		n.sub('&frac12; tsp paprika');
		n.sub('&frac12; tsp onion powder');
		n.sub('&frac12; tsp garlic powder');

n = new nutrition();
	n.serve = 324;
	n.energy.cals = 788;
	n.fat.g = 36.5;
	n.sfat.g = 17.2;
	n.Na.mg = 423;
	n.K.mg = 1446;
	n.carbs.g = 82.9;
	n.fibre.g = 18.5;
	n.sugar.g = 4.8;
	n.vitA.IU = 650;
	n.vitC.mg = 15.7;
	n.Ca.mg = 630;
	n.Fe.mg = 14.4;
n.show();


