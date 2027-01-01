const recipeData = {"title":"Lentil & Vinegar Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Lentil & Vinegar Soup`,`Main`,`"My mum Mary has made this soup for as long as i can recall. The red wine vinegar is essential, as it gives the lentils a nice sweetness. Use good quality vinegar - it really will make a difference." - George Calombaris.`);

i = new info('Prep Time', '10 min');

	 i = new info('Cook Time','40 min');

	 i = new serving('Yield', 6, 'Serves');

	 i = new info('Derivative','Australian Good Food');

i = new ingredient('');
	i.add(500, 'g green lentils','rinsed, drained');
	i.add(6, ' ripe tomatoes','quartered');
	i.add(0.25, ' cup extra virgin olive oil');
	i.add(1, ' onion','finely chopped');
	i.add(2, ' carrots','finely diced');
	i.add(2, ' stalks celery','finely diced');
	i.add(5, ' cloves garlic','finely sliced');
	i.add(2, ' bay leaves');
	i.add(0.25, ' cup red wine vinegar','or to taste');
	i.add(6, ' slices crusty bread','to serve');

m = new method('');
	m.add('Place lentils and 4 cups of water in a large pan on high heat. Bring to boil. Drain immediately.');
	m.add('Using a stick blender, blend the tomato until pureed. Strain the puree through a sieve.');
	m.add('Heat oil in a large pan on high. Cook onion, carrot, celery and garlic for 2-3 minutes, until the onion softens.');
	m.add('Add bay leaves, tomato puree, lentils and 4 cups of water. Bring to a boil.');
	m.add('Reduce hetat to medium, cover and simmer, stirring occasionally, for 30-35 minutes, until the lentils soften.');
	m.add('Stir through vinegar and season to taste. Serve with crusty bread.');

n = new nutrition();
	n.energy.kJ = 1696;
	n.protein.g = 24;
	n.fat.g = 12;
	n.sfat.g = 2;
	n.carbs.g = 45;
	n.sugar.g = 6;
	n.fibre.g = 15;
	n.Na.mg = 138;
n.show();


