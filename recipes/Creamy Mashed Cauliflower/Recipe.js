const recipeData = {"title":"Creamy Mashed Cauliflower","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Creamy Mashed Cauliflower`,`Side`,`So tasty in its own right, you won’t just make it as a low carb alternative to mashed potato!`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(1000, 'g cauliflower <note-ref>, in florets</note-ref>');
	i.add(2, ' cloves garlic<note-ref>, peeled whole</note-ref>');
	i.add(30, 'g unsatled butter');
	i.add(25, 'g parmesan<note-ref>, shredded</note-ref>');
	i.add(0.25, ' cup sour cream<note-ref>, optional</note-ref>');
	i.add('Salt and pepper');
	i.add('Melted butter, parsley and pepper<note-ref>, optional, for garnish</note-ref>');

m = new method('');
	m.add('Cut the larger florets in half or quarter so they’re all about the same size.');
	m.add('Add cauliflower and garlic into a large pot of boiling water and cook for 10 minutes until very soft. Scoop out a mug of cooking water and set aside. ');
	m.add('Drain well, then transfer to food processor. Add remaining ingredients and blitz until smooth. ');
	m.add('<note-ref>Use handheld blender stick if you don’t have food processor.</note-ref> Use reserved cooking water to adjust consistency to taste and help puree smooth. Adjust salt and pepper to taste.');
	m.add('Transfer to serving bowl, drizzle with melted butter and garnish with parsley if desired. Serve as a side with anything that you’d usually serve with mashed potato!');

n = new notes();
	n.add('Substitutions to make dairy free, to taste or what you have:');
	n.sub('<strong>Butter:</strong> extra virgin olive oil');
	n.sub('<strong>Parmesan:</strong> &frac14; - &frac12; tsp vegetable stock powder <note-ref>(for "umami" flavour that parmesan provides)</note-ref>');
	n.sub('<strong>Sour cream:</strong> 60g cream cheese');
	n.sub('<strong>Cooking water:</strong> milk');
	n.add('Keeps for 3 to 5 days in the fridge, and also freezes fine! Thaw then reheat in the microwave - or even gently on the stove.');


n = new nutrition();
	n.energy = '111cal';
	n.protein.v = '4g';
	n.fat.v = '7g';
	n.sfat.v = '4g';
	n.chol.v = '17mg';
	n.carbs.v = '9g';
	n.sugar.v = '3g';
	n.fibre.v = '3g';
	n.Fe.v = '0.7mg';
	n.Na.v = '125mg';
	n.K.v = '511mg';
	n.Ca.v = '98mg';
	n.vitA.v = '210IU';
	n.vitC.v = '80.7mg';
n.show();
	


