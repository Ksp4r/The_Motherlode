const recipeData = {"title":"Country Italian Beef","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Country Italian Beef`,`Main`);
	h.add('Fennel and parsnips are an appealing change of pace from celery and carrots in this bold-flavored beef stew recipe.');
	
i = new info('Prep Time', '25 min');
	
i = new info('Cook Time', '8, ' hrs');
	
i = new serving('Yield', 6, 'Serves');
	
i = new info('Derivative','Better Homes & Gardens');
	
i = new ingredient('');
	i.add(1000, 'g boneless beef chuck roast','fat trimmed, cut into 5cm pieces');
	i.add(225, 'g tiny new potatoes','halved or quartered');
	i.add(2, ' medium carrots or parsnips','peeled, cut into 2.5 - 5cm pieces');
	i.add(1, ' large onion','chopped, ~1 cup');
	i.add(1, ' medium fennel bulb','trimmed, cut into 1.25cm wedges');
	i.add(1, ' tsp dried rosemary','crushed');
	i.add(415, 'ml beef broth');
	i.add(1, ' cup dry red wine','or beef broth');
	i.add(170, 'g  tomato paste');
	i.add(2, ' tbsp quick-cooking tapioca');
	i.add(0.5, ' tsp ground black pepper');
	i.add(4, ' cloves garlic','minced');
	i.add(1, ' - 2 cups basil / spinach leaves','or torn fresh escarole');
	
m = new method('');
	m.add('In a 4 - 5L slow cooker, combine potatoes, carrots, onion, and fennel. Add meat and sprinkle with rosemary.');
	m.add('In a medium bowl, whisk together broth, wine, tomato paste, tapioca, pepper, and garlic. Pour over mixture in cooker.');
	m.add('Cover and cook on low-heat setting for 8 - 10 hours or on high-heat setting for 4 - 5 hours. Just before serving, stir in basil.');
	
n = new notes();
	n.add('User Comments:');
		n.sub('Easy to make. I think I’ll cut down on the amount of fennel the next time I make it, though.');
			n.sublist.setAttribute('class','quote');
	
n = new nutrition();
	n.energy = '336cal';
	n.fat.v = '6g';
	n.carbs.v = '28g';
	n.protein.v = '36g';
n.show();
	


