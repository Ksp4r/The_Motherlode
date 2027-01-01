const recipeData = {"title":"Meatball Parmesan Casserole","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Nut Free"],"hero":["Turkey Mince"],"keyword":["Make Ahead"]}

//Version 2.3.1






h = new header(`Meatball Parmesan Casserole`,`Main`);
	h.add('Healthy, baked, Turkey Meatballs in this delicious casserole. Move over Chicken Parmesan, there’s a new dinner at the table!');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '55 min');

i = new serving('Yield',40, 'Meatballs');

i = new info('Derivative','Shugary Sweets');

i = new ingredient('For the Meatballs:');
	i.add(500, 'g turkey mince');
	i.add(1, ' large egg');
	i.add(0.5, ' cup plain breadcrumbs');
	i.add(1, ' tbsp Italian seasoning');
	i.add(3, ' tbsp parmesan','grated');
	i.add(0.5, ' tsp garlic powder');
	i.add(0.5, ' tsp cooking salt');
	i.add(6, ' cranks ground black pepper');

i = new ingredient('For the Casserole:');
	i.add(680, 'g  spaghetti sauce');
	i.add(0.5, ' cup parmesan','shredded');
	i.add(1, ' cup mozzarella','shredded');

m = new method('Make the Meatballs:');
	m.add('Preheat the oven to 220&deg;C. Line a baking tray with baking paper.');
	m.add('In a large bowl, mix together the meatball ingredients until combined evenly. <note-ref>I use my hands.</note-ref> Roll into 40 balls.');
	m.add('Space evenly on the prepared tray and bake for 20 - 25 minutes.');

m = new method('Make the Casserole:');
	m.add('Lower the oven to 190&deg;C. Pour half the spaghetti sauce into a 2L baking dish and top with meatballs. Pour the remaining sauce over the meatballs, top with parmesan and mozzarella and cover with foil.');
	m.add('Bake for 30 minutes, remove the foil and bake for a further 5 minutes until the cheese is melted.');
	m.add('Serve as-is, or with a pile of pasta. Also great in a sub or sandwich!');

n = new notes();
	n.add('Meatballs can also be made with beef mince.');
	n.add('You can bake the meatballs ahead of time and then freeze them for later:');
		n.sub('Let the meatballs cool, freeze on the baking tray, then transfer the frozen meatballs to an airtight container.');
		n.sub('When ready, add the frozen meatballs right in and add a few minutes of baking time.');

n = new nutrition();
	n.serve = '4 meatballs';
	n.energy.cals = 216;
	n.carbs.g = 8;
	n.protein.g = 16;
	n.fat.g = 12;
	n.sfat.g = 4;
	n.chol.mg = 80;
	n.Na.mg = 424;
n.show();


