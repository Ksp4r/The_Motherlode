const recipeData = {"title":"One Pot Beef Goulash","version":"2.3.1","type":"Main","meal":["Main","Soup","Pasta"],"style":[],"diet":["Nut Free"],"hero":["Beef Top Sirloin"],"keyword":["All in One","Simple","Fast"]}

//Version 2.3.1






h = new header(`One Pot Beef Goulash`,`Main`);
	h.add('Make this simple beef goulash recipe for when you need a comforting dinner but don’t have a lot of time to spend in the kitchen. This one-pot recipe has a secret ingredient (cocoa powder!) that really gives this broth-based pasta a rich flavor.');
	
i = new info('Prep Time','25 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 6, 'Cups');

i = new info('Derivative','Better Homes & Gardens');

i = new ingredient();
	i.add(225, 'g beef top sirloin steak','fat trimmed');
	i.add('Salt and black pepper');
	i.add(1, ' tsp olive oil');
	i.add(0.75, ' cup carrots','thinly sliced');
	i.add(0.5, ' cup chopped onion');
	i.add(2, ' cloves garlic','minced');
	i.add(430, 'ml beef broth');
	i.add(410, 'g diced tomatoes');
	i.add(1.5, ' cups water');
	i.add(1, ' tsp unsweetened cocoa powder');
	i.add(170, 'g  wide noodles');
	i.add(1.5, ' cups cabbage','thinly sliced');
	i.add(2, ' tsp paprika');

i = new ingredient('To Serve:')
	i.add(0.25, ' cup light sour cream');
	i.add('Fresh Parsley','optional');
	i.add('Paprika','optional');

m = new method();
	m.add('Sprinkle the beef with salt and pepper, then cut into 1.25cm cubes.');
	m.add('Heat oil in a 3 - 4L pot over medium high heat. Add the meat and cook, stirring, for 6 minutes until browned. Add the carrots, onion and garlic and cook, stirring, for 3 minutes until the onion softens.');
	m.add('Stir in the beef broth, tomatoes, water and cocoa powder and bring to a boil. Reduce the heat and simmer, uncovered, for 10 minutes.');
	m.add('Stir in the noodles, cabbage and paprika and simmer, uncovered, for 5 - 7 minutes, stirring occasionally, until the noodles are tender but still firm. Remove from heat and serve, topped with sour cream, parsley and extra paprika.');

n = new nutrition();
	n.energy.cals = 321;
	n.fat.g = 7;
	n.sfat.g = 2;
	n.chol.mg = 74;
	n.Na.mg = 694;
	n.carbs.g = 43;
	n.sugar.g = 7;
	n.protein.g = 22;
	n.vitC.mg = 30.5;
	n.Ca.mg = 112;
	n.Fe.mg = 3.2;
	n.K.mg = 766;
n.show();


