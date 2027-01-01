const recipeData = {"title":"Cook-ahead Casserole","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":["Beef Blade"],"keyword":[]}

//Version 1.0.0







h = new header(`Cook-ahead Casserole`,`Main`);
	h.add('"With work and a 15-month-old to juggle, i like to prepare in advance. that’s why I created my Cook-ahead Casserole." - Ashleigh Witham');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '1 hr 30 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Woolworths recipe card');

i = new ingredient('');
	i.add(2, ' tbsp oil');
	i.add(1500, 'g boneless blade beef');
	i.add(1, ' large onion','chopped');
	i.add(2, ' carrots','peeled, chopped');
	i.add(2, ' stalks celery','chopped');
	i.add(2, ' cloves garlic','peeled');

i = new ingredient('');
	i.add(1, ' tsp dried thyme');
	i.add(3, ' cups beef stock');
	i.add(0.25, ' cup tomato puree / sauce');
	i.add(1, ' tbsp flour');
	i.add(1, ' splash of Worcestershire sauce');

m = new method('');
	m.add('Preheat the oven to 160&deg;C.');
	m.add('Heat half the oil in a large heatproof casserole pan. Add the meat and brown all over. Remove to a bowl.');
	m.add('Add the rest of the oil and cook the onion, carrot celery and garlic for 5 minutes. Sprinkle over the flour and mix well.');
	m.add('Return the meat to the pan with thyme, stock, puree and worcestershire sauce.');
	m.add('Season with salt and pepper and mix well.');
	m.add('Cover the pan and bake for 1&frac12; hours until tender, stirring occasionally.');

n = new notes();
	n.add('If you have too much, just freeze it for a quick meal that’s ready when you are.');


