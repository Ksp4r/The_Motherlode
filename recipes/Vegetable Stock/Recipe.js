const recipeData = {"title":"Vegetable Stock","version":"3.0.0","type":"Method","meal":["Method","Stock"],"style":[],"diet":["Vegetarian","Vegan","Gluten Free","Nut Free"],"hero":["Mixed vegetables"],"keyword":["All in One","Simple"]}

//Version 3.0.0






h = new header(`Vegetable Stock`,`Method`);
	h.add('This is an easy, classic vegetable stock that’s an essential addition to every cook’s toolkit. It will complement and bring flavour into anything you use it in.');
	h.add('As with all stocks, homemade vegetable stock is far superior to store bought, with the added bonus that it’s the easiest of all stocks to make! The ingredients are simple, affordable and very minimal waste is discarded after straining compared to meat based stocks.');

i = new info('Cook Time','2 hrs');

i = new serving('Yield',1, 'Litre');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(2000, 'ml water');
	i.add(360, 'g carrots','unpeeled, cut in 3');
	i.add(250, 'g onion','quartered');
	i.add(180, 'g celery stem','cut in 4');
	i.add(2, ' cloves garlic','smashed, note 1');
	i.add(10, 'g parsley');
	i.add(1, ' bay leaf');
	i.add(1, ' sprig thyme');
	i.add(0.5, ' tsp black peppercorns');
	i.add(0.5, ' tsp coriander seeds');
	i.add(1, ' tsp cooking salt','optional, note 2');


m = new method();
	m.add('Place all ingredients in a large pot and bring to a simmer over high heat. Reduce the heat to low and simmer, uncovered, for 2 hours. <note-ref>The water should not be bubbling, it should just ripple gently. Stock should reduce by half.</note-ref>');
	m.add('Strain, pressing juices out of the vegetables. <note-ref>You should have 1L of stock remaining. if you have much more than this, return the luquid to the pot and simmer to continue to reduce.</note-ref>');
	m.add('Use in place of store bought stock in any recipe. <note-ref> 1:1 substitution.</note-ref>');
	
n = new notes();
	n.add('To smash garlic, place the side of a large knife on garlic then use the heel of your hand to bash the side of the knife once, making the garlic burst open but mostly hold together.');
	n.add('The salt quantity is required to make vegetable stock taste like store bought stock. It’s optional however because one of the nice things about homemade stocks is that you can make the saltiness to your taste. For meat-based stocks, I do not add salt so they can be reduced by 80%+ to make jus without ending up too salty. We don’t usually make jus with vegetable stock, so you can salt it if you wish.');
	n.add('Keeps in the fridge for 5 days, or in the freezer for 3 months. I usually freeze in 1 cup portions in jars, small ziplock bags or plastic containers.');

n = new nutrition();
	n.energy.cals = 113;
	n.carbs.g = 26;
	n.protein.g = 3;
	n.fat.g = 1;
	n.sfat.g = 1;
	n.Na.mg = 2416;
	n.K.mg = 624;
	n.fibre.g = 7;
	n.sugar.g = 11;
	n.vitA.IU = 20450;
	n.vitC.mg = 19;
	n.Ca.mg = 100;
	n.Fe.mg = 1;
n.show();


