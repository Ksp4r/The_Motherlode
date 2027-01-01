const recipeData = {"title":"Creamy Mushroom Pasta","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Creamy Mushroom Pasta`,`Main`);
	h.add('it’s your creamy pasta dream come true...loaded with golden buttery garlicky mushrooms! <strong>Scaling Up:</strong> Cook mushroom in batches, otherwise they’ll steam instead of going golden.');

i = new info('Prep Time','8 min');

 i = new info('Cook Time', '12 min');

 i = new serving('Yield', 2, 'Serves');

 i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(160, 'g fettuccine','or linguine, note 1');
	i.add(30, 'g unsalted butter');
	i.add(0.5, ' tbsp olive oil','note 2');
	i.add(300, 'g mushrooms','cremini / swiss brown, sliced &frac13;cm thick');
	i.add(2, ' cloves garlic','finely chopped');
	i.add(125, 'ml chicken broth / stock','low sodium');
	i.add(125, 'ml white wine','dry or rose, sub more broth');
	i.add(185, 'ml thickened cream','note 3');
	i.add(30, 'g parmesan','finely grated, note 4');
	i.add(0.5, ' tsp salt');
	i.add(0.5, ' tsp pepper');

i = new ingredient('To Serve:');
	i.add('Extra parmesan');
	i.add('Parsley','roughly chopped');

m = new method('');
	m.add('Cook pasta in salted water for 1 minute less than time per packet (start this mid mushroom cook). Just before draining, scoop out 1 cup cooking water, then drain.');
	m.add('Melt butter and heat oil in a large skillet over high heat.');
	m.add('Add mushrooms and cook, stirring regularly. When they start to sweat, add a pinch of salt and pepper.');
	m.add('When pretty golden (about 4 - 5 minutes), add garlic and cook until garlic is golden and mushroom is golden.');
	m.add('Stand back and add wine (it will be steamy!!), stir, scraping the bottom of the skillet. Simmer rapidly until wine is mostly evaporated and winey smell is gone.');
	m.add('Add broth, cream, parmesan, salt and pepper. Stir to dissolve parmesan and simmer for 2 minutes, stirring regularly.');
	m.add('Transfer pasta into sauce, toss for 1 - 2 minutes until sauce thickens and coats pasta. If sauce gets too thick, add a splash of reserved pasta cooking water.');
	m.add('Garnish with parsley and serve immediately with extra parmesan!');

n = new notes();
	n.add('Flat wide pastas are best for creamy sauces like this but any pasta will work just fine, short, long, normal or fancy. Use dried not fresh pasta.');
	n.add('Using oil + butter combo prevents butter from burning and makes it easier to make mushrooms golden.');
	n.add('Recipe will work with light cream, but obviously lacks the same amount of richness! Toss pasta at end with splash of pasta cooking water - the extra starch in the water will help make the sauce thick like using full fat cream.');
	n.add('Either finely grate your own, or buy the finely shredded parmesan at the shops (ie the short very thin strands). Do not use store bought sandy parmesan or shaved, they will not melt.');
	n.add('Keeps better than most creamy pastas I share because I use a bit more cream in this recipe than I usually do! Fridge for 3 days or so, then reheating the microwave.  Add a tiny splash of water to loosen up the sauce if needed.');

n = new nutrition();
	n.energy.cals = 893;
	n.protein.g = 24;
	n.fat.g = 58;
	n.sfat.g = 33;
	n.chol.mg = 237;
	n.carbs.g = 67;
	n.sugar.g = 5;
	n.fibre.g = 4;
	n.Fe.mg = 3;
	n.Na.mg = 1117;
	n.K.mg = 815;
	n.Ca.mg = 273;
	n.vitA.IU = 1908;
	n.vitC.mg = 9;
n.show();



