const recipeData = {"title":"Arrabiata","version":"2.3.1","type":"Main","meal":["Main","Pasta"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Spaghetti"],"keyword":[]}

//Version 2.3.1






h = new header(`Arrabiata`,`Main`);
	h.add('A classic pantry pasta');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(500, 'g dries spaghetti');
	i.add(0.25, ' cup olivev oil');
	i.add(2, ' cloves garlic','crushed');
	i.add(600, 'g tinned tomatoes','crushed');
	i.add(2, ' tbsp chilli flakes');
	i.add(0.25, ' cup chopped parsley');
	i.add('salt and pepper');
	i.add('Freshly grated parmesan','to serve');

m = new method('');
	m.add('Bring a large pot of salted water to boil and add the spaghetti. Cook until just before al dente.');
	m.add('While the pasta is cooking, place the olive oil and garlic in a pan over medium high heat. ');
	m.add('Stir until the garlic is fragrant, then add the tinned tomatoes and chilli flakes.');
	m.add('Transfer the pasta straight from the boiling water into the pan. Don’t worry that the pasta isn’t drained, you want the dripping water in the sauce to emulsify.');
	m.add('Add about &frac13; cup of the pasta water into the pan with the pasta and sauce, and toss the pasta gently. This will finish cooking the pasta and the water and oil in the sauce will emulsify, thickening and coating the pasta.');
	m.add('Toss through parsley and chili flakes, season to taste with salt and pepper. Serve with freshly grated parmesan.');

n = new notes();
	n.add('Time the pasta so it finishes cooking when the sauce is ready. If you leave cooked pasta sitting in a colander, it sticks together and goes hard as it cools. Ideal is to use tongs to transfer it straight out of the boiling water into the sauce - no colander needed!');
	n.add('If your pasta DOES start to stick together and go hard, loosen it up with a splash of the reserved pasta cooking water (don’t rinse it with tap water, this washes away the starch which stops the sauce from clinging to the pasta). Alternative is to use a drizzle of oil - drizzle and toss while hot.');


