const recipeData = {"title":"Mustard-herb Beef Stew","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Lactose Free","Nut Free"],"hero":["Beef Chuck"],"keyword":["All in One","Simple"]}

//Version 2.3.1






h = new header(`Mustard-herb Beef Stew`,`Main`);
	h.add('Basic meat and potatoes get bold flavor after simmering in this heady combination of dark beer, onions, thyme, and parsley. This hearty stew is a perfect winter recipe.');

i = new info('Prep Time','30 min');

i = new info('Cook Time', '1 hr');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Better Homes & Gardens');

i = new ingredient();
	i.add(1/3, ' cup plain flour');
	i.add(1, ' tbsp fresh flat-leaf parsley');
	i.add(1, ' tsp fresh thyme',', crushed, &frac12; tsp dried');
	i.add(680, 'g  beef chuck','boneless, cut 3cm');
	i.add(2, ' tbsp olive oil');
	i.add(250, 'g cipolini onion','peeled, or 1 medium onion peeled and cut into wedges');
	i.add(4, ' carrots','peeled, cut 2.5cm pieces');
	i.add(225, 'g cremini mushrooms','halved if large');
	i.add(8, ' tiny Yukon Gold potatoes','halved');
	i.add(3, ' tbsp tomato paste');
	i.add(2, ' tbsp spicy brown mustard');
	i.add(415, 'ml beef broth');
	i.add(355, 'ml dark porter beer','or non-alcoholic beer');
	i.add(1, ' bay leaf');
	i.add('Crusty bread','sliced, to serve');
	i.add(0.5, ' tsp salt');
	i.add(1, ' tsp pepper');

m = new method();
	m.add('In a large bowl, combine the flour, parsley, thyme, salt and pepper. Add the beef, a few slices at a time, and stir to coat. <note-ref>Reserve leftover flour mixture.</note-ref>');
	m.add('In a 6L casserole dish, heat oil over medium high heat. Brown the beef, stir in onions, carrots, mushrooms and potatoes and cook, stirring, for 3 minutes.');
	m.add('Stir in tomato paste, mustard and the remaining flour mixture. Add the broth, beer and bay leaf and bring to a boil. Reduce heat, cover and simmer for 1 - 1&frac14; hours until the beef is tender. Remove from heat and discard the bay leaf. Serve with crusty bread.');

n = new notes();
	n.add('');

n = new nutrition();
	n.serve = '1&frac12; cups';
	n.energy.cals = 426;
	n.fat.g = 11;
	n.carbs.g = 43;
	n.protein.g = 33;
n.show();


