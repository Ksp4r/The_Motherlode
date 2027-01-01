const recipeData = {"title":"Mole-style Beef Soup","version":"2.3.1","type":"Main","meal":["Main","Soup"],"style":[],"diet":["Gluten Free","Nut Free","Lactose Free"],"hero":["Beef Mince"],"keyword":["Simple","Fast","All in One"]}

//Version 2.3.1






h = new header(`Mole-style Beef Soup`,`Main`);
	h.add('Pronounced mo-Lay, this complex Mexican sauce is deep reddish brown with peppery flavor balanced with spicy cinnamon and undertones of cocoa. The rich, thick sauce complement this soup perfectly.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','20 min');

i = new serving('Yield',8.5, 'Cups');

i = new info('Derivative','Better Homes & Gardens');

i = new ingredient();
	i.add(500, 'g lean beef mince');
	i.add(565, 'g canned diced tomatoes with green chillies','not drained');
	i.add(425, 'g tomato sauce');
	i.add(430, 'ml beef broth','low sodium');
	i.add(1, ' cup onion','chopped');
	i.add(1, ' cup green / red capsicum','chopped');
	i.add(1, ' tbsp brown sugar','packed');
	i.add(1, ' tbsp chilli powder');
	i.add(2, ' tsp cocoa powder','unsweetened');
	i.add(2, ' tsp dried oregano','crushed');
	i.add(0.5, ' tsp ground cinnamon');
	i.add(2, ' cloves garlic','minced');
	
i = new ingredient('To Serve:');
	i.add('Corn bread');

m = new method();
	m.add('Combine all the ingredients in a 5 - 6L casserole dish and bring to a boil.');
	m.add('Reduce heat and simmer, covered, stirring occasionally, for 20 minutes or until meat is cooked through and flavours are blended. Serve with corn bread.');

n = new nutrition();
	n.energy.cals = 232;
	n.fat.g = 12;
	n.carbs.g = 15;
	n.protein.g = 17;
n.show();


