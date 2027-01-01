const recipeData = {"title":"Baked Greek Lamb Stew","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Nut Free"],"hero":["Lamb Chop","Yoghurt","Fennel"],"keyword":[]}

//Version 2.3.1






h = new header(`Baked Greek Lamb Stew`,`Main`);

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','kitchen.nine.com.au');

i = new ingredient('');
	i.add(1, ' tbsp extra-virgin olive oil');
	i.add(8, ' forequarter chops','trimmed');
	i.add(2, ' onions','cut into thick wedges');
	i.add(2, ' bulbs fennel','trimmed, sliced');
	i.add(2, ' stalks celery','sliced, Note 1');
	i.add(2, ' cloves garlic','sliced');
	i.add(3, ' sprigs oregano');
	i.add(1, ' stalk rosemary');
	i.add(1, ' lemon','quartered, extra to serve');
	i.add(1, ' tbsp ouzo');
	i.add(1.5, ' cups beef stock');
	i.add('Oil','for shallow frying');
	i.add('Toasted pita bread','to serve');

i = new ingredient('Yoghurt Topping:');
	i.add(500, 'g Greek yoghurt','excess liquid drained');
	i.add(0.5, ' cup mint','chopped');
	i.add(1, ' egg-white');

m = new method('');
	m.add('Preheat the oven to 180&deg;C.');
	m.add('Heat the oil in large, flameproof casserole dish on high. Brown the meat, in two batches, and transfer to a plate.');
	m.add('Saute the onion, fennel, celery and garlic in the same dish for 4-5 minutes, until golden. Add the herbs and lemon and cook, stirring, for 1 minute. Stir in the ouzo to deglaze.');
	m.add('Return the lamb to the dish, add the stock and bring to boil. Bake, covered, for 40-45 minutes, until the lamb is tender. Increase the oven to 200&deg;C.');

m = new method('Make the yoghurt topping:');
	m.add('In a bowl, combine the yogurt, mint and egg white. Season to taste.');
	m.add('Spread topping over stew. Bake, uncovered, for 10-15 minutes, until firm and golden. Serve with toasted pita and lemon wedges.');

n = new notes();
	n.add('If preferred, the celery leaves can be fried for 30 seconds and used as a garnish.');


