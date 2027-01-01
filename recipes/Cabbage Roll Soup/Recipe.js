const recipeData = {"title":"Cabbage Roll Soup","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Cabbage Roll Soup`,`Main`,`Cabbage might give this soup its name, but ground beef makes it hearty. Serve this warm, comforting soup on a chilly winter night.`);
	
i = new info('Prep Time', '20 min');
	
i = new info('Cook Time', '7 hr 30 min');
	
i = new serving('Yield', 9, 'Cups');
	
i = new info('Derivative', 'Better Homes & Gardens');
	
i = new ingredient('');
	i.add(530, 'g cooked rice<note-ref>, white or brown</note-ref>');
	i.add(410, 'g fire-roasted tomatoes<note-ref>, diced, not drained</note-ref>');
	i.add(1, ' cup hot-style vegetable juice<note-ref>, whatever the hell that is</note-ref>');
	i.add(2, ' tbsp tomato paste');
i = new ingredient('Slow Cooker:');
	i.add(4, ' cups cabbage<note-ref>, 1.25cm slices</note-ref>');
	i.add(340, 'g lean ground beef');
	i.add(430, 'ml beef broth<note-ref>, salt-reduced</note-ref>');
	i.add(1, ' cup onion<note-ref>, chopped</note-ref>');
	i.add(2, ' tbsp Worcestershire sauce');
	i.add(2, ' cloves garlic<note-ref>, minced</note-ref>');
	i.add(0.5, ' tsp salt');
	i.add(0.25, ' tsp allspice');


m = new method('');
	m.add('In a 4 - 4.5L slow cooker, combine the slow cooker ingredients, stirring to break up the meat. Cover and cook on low for 7 - 8 hours, or high for 3.5 - 4 hous');
	m.add('Stir the remaining ingredients into the cabbage mixture. Cover and cook for 30 minutes more, then serve.');
	
n = new notes();
	n.add('User Comments:');
		n.sub('While this is a good basic, low-flavor profile soup, it was just too bland for us. The texture is more like a casserole than a soup.');
			n.sublist.setAttribute('class','quote');
	
n = new nutrition();
	n.serve = '1&frac12; cups';
	n.energy.cals = 218;
	n.protein.g = 15;
	n.fat.g = 7;	
	n.sfat.g = 2;
	n.chol.mg = 37;
	n.carbs.g = 25;
	n.sugar.g = 8;
	n.Fe.mg = 3.1;
	n.Na.mg = 690;
	n.K.mg = 537;
	n.Ca.mg = 77;
n.show();
	


