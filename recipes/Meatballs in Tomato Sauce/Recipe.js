const recipeData = {"title":"Meatballs in Tomato Sauce","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Keto"],"hero":[],"keyword":[]}

//Version 2.3.1






h = new header(`Meatballs in Tomato Sauce`,`Main`);
	h.add('');

i = new serving('Yield', 2, 'Serves');

i = new info('Derivative','Deborah Murtagh');

i = new ingredient();
	i.add(0.5, ' onion','optional');
	i.add(4, ' tomatoes');
	i.add('Kelp salt');
	i.add(20, 'ml apple cider vinegar');
	i.add(2, ' cloves garlic','crushed');
	i.add(0.5, ' cup water');
	i.add('Coconut oil','for frying');

i = new ingredient('Meatballs:');
	i.add(100, 'g lean beef fillet');
	i.add(100, 'g zucchini');
	i.add(1, ' clove garlic');
	i.add('Cracked pepper');
	i.add('Fresh Thyme');
	
m = new method();
	m.add('Chop everything finely and cook in a pot with a lid so you don’t lose anyhting to evaporation.');
	m.add('Pulse all ingredients together in a food processor, or just chop all finely together to form a mince. Roll into 5 balls and fry in coconut oil just until brown on the outside and still raw in the middle.');
	m.add('Place half the tomato sauce in an ovenproof ramekin. Add the meatballs and pop in the oven to cook for 5 - 7 minutes. let rest for 5 minutes and eat.');
	m.add('Top with a serving of parmesan if desired.');


