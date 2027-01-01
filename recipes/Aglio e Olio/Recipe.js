const recipeData = {"title":"Aglio e Olio","version":"3.0.0","type":"Main","meal":["Main","Pasta"],"style":[],"diet":["Vegetarian"],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Aglio e Olio`,`Main`);
	h.add('The king of all Italian pastas. Simplicity at its best.');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield',4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

{i = new ingredient('');
	i.add(500, 'g dried spaghetti');
	i.add(0.5, ' cup olive oil');
	i.add(10, ' cloves garlic','sliced');
	i.add(1, ' tbsp red chilli flakes');
	i.add(0.25, ' cup parsley','finely chopped');
	i.add('Salt and pepper');
	i.add('Fresh parmesan','grated, to serve');
	
}

m = new method('');
	m.add('Bring a large pot of salted water to boil and add the spaghetti. Cook until just before al dente (ie. slightly undercooked).');
	m.add('While the pasta is cooking, place the olive oil and garlic in a pan over medium high heat. Stir until the garlic is golden, but be careful not to burn it. ');
	m.add('Transfer the pasta straight from the boiling water into the pan. Don’t worry that the pasta isn’t drained, you want the dripping water in the sauce to emulsify.');
	m.add(`Add about ${frac(1,3)} cup of the pasta water into the pan with the pasta and sauce, and toss the pasta gently. This will finish cooking the pasta and the water and oil will emulsify, thickening and coating the pasta, making it look gloriously glossy.`);
	m.add('Toss through parsley and chili flakes, season to taste with salt and pepper. Serve with freshly grated parmesan.');

 


