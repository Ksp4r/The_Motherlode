const recipeData = {"title":"Pad Thai","version":"2.4.0","type":"Main","meal":["Main","Noodles"],"style":["Thai"],"diet":["Lactose Free"],"hero":["Noodles","Chicken Breast","Peanut"],"keyword":[]}

//Version 2.4.0






h = new header(`Pad Thai`,`Main`);
	h.add('Here’s a Pad Thai recipe that really does taste just as good as takeout from good Thai restaurants, and you’ll find everything you need at the supermarket.');
	h.add('I use chicken here but feel free to switch with any protein, even prawns. ');
	
i = new info('Prep Time','20 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(125, 'g Pad Thai dried rice sticks','note 1');

i = new ingredient('Sauce:');
	i.add(1.5, ' tbsp tamarind puree','note 2');
	i.add(3, ' tbsp brown sugar','packed');
	i.add(2, ' tbsp fish sauce','note 3');
	i.add(1.5, ' tbsp oyster sauce','note 4');

i = new ingredient('For Serving:');
	i.add('Lime wedges');
	i.add('Ground chilli / cayenne pepper','optional');
	i.add('Bean sprouts');

i = new ingredient('Stir Fry:');
	i.add(2, ' tbsp vegetable / canola oil','extra as needed');
	i.add(0.5, ' brown / yellow onion','sliced');
	i.add(2, ' cloves garlic','finely chopped');
	i.add(150, 'g chicken breast','or thigh, thinly sliced');
	i.add(2, ' eggs','lightly whisked');
	i.add(1.5, ' cups bean sprouts');
	i.add(0.5, ' cup firm tofu','cut in 3cm batons');
	i.add(0.25, ' cup garlic chives','cut in 3cm pieces');
	i.add(0.25, ' cup peanuts','finely chopped');

m = new method();
	m.add('Place the noodles in a large bowl with plenty of boiling water and allow to soak for 5 minutes. Drain in a colander and quickly rinse under cold water. <note-ref>Don’t leave them sitting around for more than 5 - 10 minutes.</note-ref>');
	m.add('Mix the Sauce ingredients in a small bowl and set aside.');
	m.add('Heat the oil in a large, non stick pan or well seasoned skillet over high heat. Add the garlic and onion and cook for 30 seconds.');
	m.add('Add the chicken and cook for 1&frac12; minutes until mostly cooked through. Push to one side of the pan and pour the egg into the other side. Scramble using a wooden spoon. <note-ref>Add a little more oil if the pan is too dry.</note-ref>');
	m.add('Mix the egg into the chicken and add the bean sprouts, tofu, noodles and Sauce mixture. Toss gently for 1&frac12; minutes until the sauce is absorbed by the noodles.');
	m.add('Add the garlic chives and half the peanuts, toss through quickly, then remove from heat.');
	m.add('Serve immediately, sprinkled with the remaining peanuts and lime wedges on the side, with a sprinkle of chilli and a handful of extra bean sprouts on the side. Squeeze over lime juice before eating.');

n = new notes();
	n.add('I’ve tried every rice stick sold at supermarkets in Australia. Chang’s is the best – it’s less prone to breaking when it’s tossed in the pan. If you can’t find Chang’s, use another that is 2 – 3mm thick. Avoid wider rice noodles, they are more prone to breaking.');
		n.write('If using the the Erawan brand rice noodles, soak in room temp tap water for 40 – 45 minutes until noodles are silky but still a touch firm. DO NOT follow the packet directions to boil – they disintegrate in the pan!');
	n.add('Tamarind is the heart and soul of Pad Thai. The authentic version starts with tamarind pulp which needs to be soaked then strained. Puree is sold in a jar at supermarkets (Asian section), far easier! It’s a scoopable soft paste.');
		n.write('It can be labelled as Tamarind Puree or Paste (not to be confused with Tamarind concentrate which is stronger – use about &frac13; of the amount if you have this). In Australia it’s sold at Woolies, Coles, Harris Farms (Asian section) as well as Asian stores.');
		n.write('If you can’t find tamarind. Use this for the Pad Thai Sauce instead of ingredients listed above:');
			n.sub('1 tbsp ketchup');
			n.sub('2 tbsp brown sugar');
			n.sub('2 tbsp fish sauce');
			n.sub('2 tsp oyster sauce');
			n.sub('1 tsp dark soy sauce');
			n.sub('2 tbsp rice vinegar, or 1 tbsp white vinegar');
	n.add('Fish sauce can be substituted with light soy sauce, though you will lose a bit of the flavour edge that fish sauce gives it.');
	n.add('Not in authentic Pad Thai but is essential for this everyday version.');
	n.add('Garlic chives look like blades of grass and taste like garlicky chives. If you can’t find them, it’s not a deal breaker. Best to substitute with chopped shallots (aka green onion / scallions)');
	n.add('I use a skillet here, I find it easier. But if you have a well seasoned wok, make it in that if you want!');
	n.add('');

n = new nutrition();
	n.serve = 278;
	n.energy.cals = 650;
	n.fat.g = 23;
	n.sfat.g = 3.6;
	n.chol.mg = 224;
	n.Na.mg = 2036;
	n.K.mg = 422;
	n.carbs.g = 73;
	n.fibre.g = 1.8;
	n.sugar.g = 18;
	n.protein.g = 34;
	n.vitA.rdi = '5.1%';
	n.vitC.rdi = '3.8%';
	n.Ca.rdi = '8.6%';
	n.Fe.rdi = '13%';
n.show();


