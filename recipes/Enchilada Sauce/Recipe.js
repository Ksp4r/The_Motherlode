const recipeData = {"title":"Enchilada Sauce","version":"2.4.0","type":"Condiment","meal":["Condiment","Sauce"],"style":["Mexican"],"diet":["Nut Free","Lactose Free"],"hero":["Tomato"],"keyword":["Fast","Simple"]}

//Version 2.4.0






h = new header(`Enchilada Sauce`,`Condiment`);
	h.add('Enchilada sauce can make or break an enchilada dish. And homemade is always best! There are a lot of enchilada sauce recipes out there - this one is a classic essential.');

i = new info('Prep Time','3 min');

i = new info('Cook Time', '12 min');

i = new serving('Yield', 4, 'Cups');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(0.25, ' cup vegetable oil');
	i.add(0.25, ' cup plain flour');
	i.add(700, 'g tomato passata');
	i.add(1.5, ' cups low sodium chicken broth','or vegetable broth');
	i.add(1, ' tbsp dried oregano');
	i.add(2, ' tsp cumin');
	i.add(2, ' tsp paprika');
	i.add(1, ' tsp garlic powder');
	i.add(1, ' tsp onion powder');
	i.add(1, ' tbsp brown sugar');
	i.add('Salt and pepper','to taste');
	i.add('Cayenne pepper','optional');
	i.add('Ground chipotle','optional');

m = new method('');
	m.add('Heat the oil in a saucepan over medium heat. Add flour and whisk until well combined.<note-ref> About 1 minute.');
	m.add('Add remaining ingredients except salt and pepper, whisk, bring to boil, then reduce to simmer.');
	m.add('Simmer for 10 minutes or so, until thickened, whisking occasionally.');
	m.add('Season with salt and pepper.');

n = new notes();
	n.add('This can be stored for up to 1 week in the refrigerator in an airtight container. It also freezes well.');


