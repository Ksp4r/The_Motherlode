const recipeData = {"title":"Cherry Tomato & Basil Pasta","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Cherry Tomato & Basil Pasta`,`Side`,`The bright, fresh colours are irresistible!`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 2, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(2, ' tbsp olive oil');
	i.add(3, ' cloves garlic<note-ref>, thinly sliced</note-ref>');
	i.add(500, 'g cherry tomatoes');
	i.add(250, 'g spaghetti');
	i.add(1, ' cup basil leaves<note-ref>, packed</note-ref>');
	i.add('Chilli flakes<note-ref>, optional</note-ref>');
	i.add('Salt and pepper');
	i.add('Freshly grated parmesan<note-ref>, to serve</note-ref>');

m = new method('');
	m.add('Cook pasta in a large pot of generously salted water.');
	m.add('Meanwhile, heat olive oil in large pan over medium heat. Add garlic cloves and sauté so the garlic flavour infuses into the oil.');
	m.add('Add the cherry tomatoes and cook for 30 seconds, shaking the pan occasionally to roll them around. Increase heat to high, add &frac12; cup of water from the pasta pot into the pan with the tomatoes. Cook tomatoes for 3 minutes, stirring occasionally.');
	m.add('When the pasta is just before al dente, add straight into the pan. ');
	m.add('If most of the water you added to the pan previously has cooked out, then add &frac12; cup of the pasta water to the pan.');
	m.add('Season to taste with salt and pepper. Gently toss the pasta for 1 minute to allow the sauce to emulsify and finish cooking the pasta.');
	m.add('Remove from heat, stir through basil leaves and serve immediately with freshly grated parmesan.');
	


