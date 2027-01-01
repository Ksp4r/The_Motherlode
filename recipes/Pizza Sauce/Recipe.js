const recipeData = {"title":"Pizza Sauce","version":"2.3.1","type":"Condiment","meal":["Condiment","Sauce"],"style":[],"diet":[],"hero":[],"keyword":["No Cooker"]}

//Version 2.3.1






h = new header(`Pizza Sauce`,`Condiment`);
	h.add('Pick the one that suits your needs to make homemade pizza! ');
	h.add('<Strong>Instant Pizza Sauce:</strong> An intense flavour with the signature tang of tomato paste which compliments rich / intense flavoured pizza toppings. Tastes like Leggos pizza sauce sold at the stores. I use this the most often - personal taste and sheer convenience.');
	h.add('<strong>Fresh and Bright:</strong> A lighter, fresher pizza sauce thanks to the addition of passata. Ideal for more delicate toppings like margherita, vegetable pizzas and most classic Italian pizzas.');
	h.add('<strong>New York Pizza Sauce:</strong> A richly flavoured New York-style pizza sauce.');

i = new info('Prep Time', '5 min');

i = new serving('Yield', 4, 'Pizzas');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Instant:');
	i.add(1, ' cup tomato paste','unsalted, note 1');
	i.add(1, ' tsp salt');
	i.add(2, ' tsp sugar');
	i.add(2, ' tsp olive oil');
	i.add(2, ' tsp garlic','optional, finely minced');
	i.add(2, ' tbsp water');
	i.add(0.5, ' tsp dried parsley','optional');
	i.add(0.5, ' tsp dried basil','optional');
	i.add(0.5, ' tsp dried oregano','optional');

i = new ingredient('Fresh and Bright:');
	i.add(1, ' cup tomato passata','note 2');
	i.add(1, ' tbsp tomato paste');
	i.add(0.5, ' tsp salt');
	i.add(1, ' tsp sugar');
	i.add(1, ' tbsp olive oil');

i = new ingredient('New York:');
	i.add(1, ' tbsp olive oil');
	i.add(1, ' small onion','finely chopped');
	i.add(2, ' cloves garlic','grated');
	i.add(800, 'g crushed tomatoes');
	i.add(1, ' tsp dried oregano');
	i.add(0.75, ' tsp salt');
	i.add(1, ' tsp sugar');

m = new method('Instant / Fresh and Bright:');
	m.add('Combine all ingredients and mix well.');

m = new method('New York:');
	m.add('Heat oil in a heavy-based, medium saucepan over medium heat. Add onion and garlic and sauté until onions are soft but not coloured.', 1);
	m.add('Add tomatoes, oregano, salt and sugar and bring to a simmer. Reduce heat to low and cook, stirring occasionally, for 1 hour or until reduced by half. <note-ref>You will need to stir more frequently towards the end to stop the sauce catching.</note-ref>');
	m.add('Leave to cool before using.');
	
n = new notes();
	n.add('It’s common to find tomato paste with salt already added. If your tomato paste has salt already, reduce the salt quantity to &frac12; tsp.');
	n.add('Tomato passata is  pureed, strained pure tomatoes, sometimes labelled Tomato Puree in the US. Readily available in Australian supermarkets nowadays, alongside pasta sauces.');
	n.add('all 3 will keep for at least 5 days in the fridge, or freeze in portion sizes for 3 months. Leftover Fresh & Bright and New York-Style sauces make great pasta sauces! Add any ingredients you like or use as-is.');

n = new nutrition();
	n.serve = '&frac14; cup (instant sauce)';
	n.energy.cals = 82;
	n.carbs.g = 14;
	n.protein.g = 3;
	n.fat.g = 3;
	n.sfat.g = 1;
	n.Na.mg = 518;
	n.K.mg = 664;
	n.fibre.g = 3;
	n.sugar.g = 9;
	n.vitA.IU = 999;
	n.vitC.mg = 15;
	n.Ca.mg = 26;
	n.Fe.mg = 2;
n.show();


