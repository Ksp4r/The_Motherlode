const recipeData = {"title":"Cabbage Roll Casserole","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Cabbage Roll Casserole`,`Main`,`"I layer cabbage with tomato sauce and ground beef lasagna-style to create a hearty casserole that tastes like cabbage rolls but without all the work." - Doreen Martin`);
	
i = new info('Prep Time', '20 min');
	
i = new info('Cook Time', '55 min');
	
i = new serving('Yield', 12, 'Serves');
	
i = new info('Derivative', 'Taste of Home');
	
i = new ingredient('');
	i.add(1000, 'g cabbage<note-ref>, shredded</note-ref>');
	i.add(2, ' cups cooked rice');
	i.add(440, 'ml tomato sauce');
	i.add(4, ' strips bacon<note-ref> cooked and crumbed</note-ref>');
	i.add(1, ' cup mozzarella<note-ref>, shredded</note-ref>');
	i.add('Coarsely ground pepper<note-ref>, optional</note-ref>');
i = new ingredient('Beef:');
	i.add(1000, 'g ground beef');
	i.add(1, ' large onion<note-ref>, chopped</note-ref>');
	i.add(3, ' cloves garlic<note-ref>, minced</note-ref>');
	i.add(440, 'ml tomato sauce');
	i.add(1, ' tsp dried thyme');
	i.add(0.5, ' tsp dill weed');
	i.add(0.5, ' tsp rubbed sage');
	i.add(0.25, ' tsp salt');
	i.add(0.25, ' tsp pepper');
	i.add(0.25, ' tsp cayenne pepper');


m = new method('Cook the Beef:');
	m.add('Preheat oven to 190&deg;C. In a large skillet, cook beef and onion over medium heat until meat is no longer pink, breaking beef into crumbles. Add garlic; cook 1 minute longer and drain.');
	m.add('Stir in the rest of the beef ingredients and bring to a boil. Reduce heat and simmer, covered, for 5 minutes. Stir in the rice and bacon and remove from heat');
	
m = new method('Assemble and Bake:');
	m.add('Grease a 22.5 x 32.5cm baking tray and layer in a third of the cabbage. Top with half the meat mixture and repeat until finished. Pour over the remaining tomato sauce.');
	m.add('Cover and bake 45 minutes. Uncover; sprinkle with cheese. Bake until cheese is melted, about 10 minutes. Let stand 5 minutes before serving. Garnish with coarsely ground pepper.');
	
n = new nutrition();
	n.energy = '256cal';
	n.protein.v = '20g';
	n.fat.v = '13g';	
	n.sfat.v = '5g';
	n.chol.v = '56mg';
	n.carbs.v = '17g';
	n.sugar.v = '4g';
	n.fibre.v = '3g';
	n.Na.v = '544mg';
n.show();


