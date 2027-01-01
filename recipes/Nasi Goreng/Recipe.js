const recipeData = {"title":"Nasi Goreng","version":"2.3.1","type":"Side","meal":["Side","Rice"],"style":[],"diet":["Nut Free"],"hero":["Cooked Rice"],"keyword":["Fast","Simple","All in One","Recycled"]}

//Version 2.3.1






h = new header(`Nasi Goreng`,`Side`);
	h.add('A traditional Indonesian fried rice recipe which is often served with a fried egg for a protein boost to make it a meal, but I usually serve it as a side dish. The magic ingredient in this is kecap manis, a sweet soy sauce which is available in large supermarkets and of course in Asian stores.');
	h.add('Feel free to swap out the chicken for other proteins! Shrimp/prawns, tofu, beef and pork are all great alternatives.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Chicken:');
	i.add(1, ' tbsp oil');
	i.add(150, 'g chicken breast','thinly sliced, or other protein');
	i.add(1, ' tbsp kecap manis','note 1');
	i.add(2, ' cloves garlic','finely chopped');
	i.add(1, ' tsp red chilli','finely chopped, note 2');

i = new ingredient('Rice:');
	i.add(1.5, ' tbsp oil');
	i.add(1, ' small onion','diced');
	i.add(3, ' cups cooked white rice','day old, cold, note 3');
	i.add(2, ' tbsp kecap manis','note 1');
	i.add(2, ' tsp shrimp paste','optional, note 4');

i = new ingredient('Garnishes: ','(optional)');
	i.add(4, ' eggs','fried to taste');
	i.add(1, ' green onion','sliced');
	i.add('Tomatoes and cucumbers','cut into wedges');
	i.add('Fried shallots','note 5');
	i.add('Lime wedges');

m = new method('Prepare the Chicken:');
	m.add('Heat the oil in a large skillet or wok over high heat. Add chilli and garlic and stir for 10 minutes.');
	m.add('Add the onion and cook for 1 minute. Add the chicken and cook until mostly white, then add 1 tbsp kecap manis and cook for a further 1 minute until the chicken is mostly cooked through and a bit caramelised.');

m = new method('Add the Rice:');
	m.add('Add the rice, kecap manis and shrimp paste and cook, stirring constantly, for 2 minutes until the sauce reduces down and the rice grains start to caramelise. Remove from heat and serve, garnished as desired.');

n = new notes();
	n.add('Kecap Manis (sometimes called Ketjap Manis) is an Indonesian sweet soy sauce that is thicker than other soy sauces. Sometimes just labelled as "sweet soy sauce". Consistency resembles maple syrup, available in most supermarkets in Australia.');
		n.write('Also easy to make your own! Just combine &frac14; cup ordinary soy sauce (I use Kikkoman) and &frac14; cup brown sugar over medium heat. Bring to a simmer and reduce until it becomes a maple syrup consistency. It will thicken more when it cools.');
	n.add('I use 2 birds eye or Thai red chillies, adds a mild warmth, doesn’t make it spicy. Adjust to taste. Chilli paste can also be used instead - add it when you add the rice.');
	n.add('All types of fried rice are best made using day old cooked rice that has been refrigerated overnight. It dries it out, making it easier to stir fry to evenly coat the grains with the flavourings. TIP: Keep bags of cooked rice in the freezer! Fabulous for fried rice, or even using plain.');
	n.add('Shrimp paste adds depth of flavour and complexity, but is optional. Traditional dish uses belacan which is dried shrimp blocks, requires crumbling then toasting prior to use. Same flavour achieved with any shrimp paste which you can just dollop in. Any shrimp paste brand / type is fine.');
		n.write('Still tasty without shrimp paste. Substitute with more kecap manis or 1 tbsp fish sauce!');
	n.add('Fried shallots are sliced shallots that have been fried until crunchy. They are a great garnish and add a pop of texture to the dish but are optional because it’s not traditional. Fried shallots can be purchased at most supermarkets in Australia.');
	n.add('As with all fried rice, it keeps great for a day or two in the fridge, then I find it gets a bit dry. Salvage it with a sprinkle of water then microwave it - makes it all steamy and moist again! Do the same if you freeze it.');
	
n = new nutrition();
	n.serve = '187g + egg';
	n.energy.cals = 453;
	n.carbs.g = 58.6;
	n.protein.g = 23.7;
	n.fat.g = 13;
	n.sfat.g = 2.4;
	n.chol.mg = 196;
	n.Na.mg = 898;
	n.K.mg = 290;
	n.fibre.g = 1.3;
	n.sugar.g = 1.2;
	n.vitA.IU = 200;
	n.vitC.mg = 1.7;
	n.Ca.mg = 60;
	n.Fe.mg = 4.6;
n.show();


