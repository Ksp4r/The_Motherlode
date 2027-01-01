const recipeData = {"title":"Carb Free Lasagna","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":["Keto"],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Carb Free Lasagna`,`Main`,`This is a wonderful recipe that is high in fibre and contains virtually no carbs.`);

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative', 'Deborah Murtagh');

i = new ingredient('');
	i.add(0.5, ' cup psyllium husks');
	i.add(2, ' tsp xanthum gum');
	i.add(4, ' eggs');
	i.add(3, ' tbsp coconut flour<note-ref>, extra for dusting</note-ref>');
	i.add(150, 'g cream cheese<note-ref>, full-fat</note-ref>');


m = new method('');
	m.add('Place all your ingredients into food processor and whizz until smooth.');
	m.add('Leave to rest for 10 to 15 mins.');
	m.add('Remove from the food processor. Your dough should not be sticky. If it is place it back into your food processor and whizz again with an additional 1-2 tbsp of psyllium.');
	m.add('You can either roll out now, or wrap in cling film and place in the refrigerator to use the following day or two. ');
	m.add('Cut your dough into quarters and using coconut flour lightly dust your counter and roll out thinly. You can either use immediately or dry it as you would fresh gluten pasta.');
	m.add('Roll your prepared pasta sheets thinly and use/bake as you would fresh lasagna sheets.');


