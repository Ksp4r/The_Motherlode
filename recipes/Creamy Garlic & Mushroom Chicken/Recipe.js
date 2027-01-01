const recipeData = {"title":"Creamy Garlic & Mushroom Chicken","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Creamy Garlic & Mushroom Chicken`,`Main`,``);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '45 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Baccarat');
	i.add('Le Connoisseur');

i = new ingredient('');
	i.add(8, ' chicken breasts<note-ref>, thinly sliced');
	i.add(6, ' tbsp olive oil');
	i.add(500, 'g mushrooms<note-ref>, sliced');
	i.add(60, 'g unsalted butter');
	i.add(4, ' cloves garlic<note-ref>, minced');
	i.add(2, ' tbsp flour');
	i.add(350, 'ml chicken stock');
	i.add(375, 'ml  thickened cream');
	i.add(150, 'g parmesan<note-ref>, grated');
	i.add(150, 'g frozen spinach');
	i.add('Salt and pepper');

m = new method('');
	m.add('Season chicken breasts with salt and pepper, if they are quite thick slice in half widthwise or butterfly. In a large cast iron pot, heat olive oil and fry the chicken breasts over medium-high heat until golden on each side and cooked through. Cook the chicken in batches to avoid overcrowding the pot. Set aside on a plate once cooked.');
	m.add('Add another tbsp of olive oil to the pan and cook the mushrooms for about 3-5 minutes. Set aside on a plate once cooked.');
	m.add('To make the creamy sauce, add the butter to the pot and melt, then add garlic and simmer for a few minutes until fragrant. Whisk in the flour until the butter thickens. Next, slowly whisk in the chicken stock and cream.');
	m.add('Add spinach, season with salt and pepper, and let the sauce simmer and thicken for 10 minutes. Stir through the parmesan cheese.');
	m.add('Return the chicken and mushrooms to the pot and stir through the creamy sauce to warm the chicken. Serve with mashed potato or rice.');
	


