const recipeData = {"title":"Pork Carnitas Tacos","version":"2.4.0","type":"Main","meal":["Main"],"style":["Mexican"],"diet":["Nut Free"],"hero":["Pork Carnitas"],"keyword":[]}

//Version 2.4.0






h = new header(`Pork Carnitas Tacos`,`Main`);
	h.add('A Pork Carnitas Taco spread, a copy cat of the famous Carnitas tacos at Old Town Mexican Cafe in San Diego (just 30 minutes from the Mexican border), reputed to be the BEST in town! My Pork Carnitas are ridiculously easy, yet packed full of flavour, succulent and has plenty of the all important golden brown bits!!');

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '5 min');

i = new serving('Yield', 4, 'Tacos');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(lnk('Pork Carnitas'));
	i.add('Spicy tomato salsa');
	i.add('Small tortillas');
	i.add('Avocado slices');
	i.add('Tomato Slices');
	i.add('Lime wedges');
	i.add('White onions','finely sliced or diced');
	i.add('Coriander / cilantro leaves');
	i.add('Grated Cheese');

i = new ingredient('Dressed Up Refried Beans: ','(Note 1)');
	i.add(0.25, ' cup white / brown / yellow onion','Finely chopped');
	i.add(1, ' clove garlic','minced');
	i.add(2, ' tbsp olive oil');
	i.add(435, 'g canned refrieed beans');
	i.add(1, ' tsp onion powder','or garlic powder');
	i.add(0.5, ' tsp cumin');
	i.add(0.25, ' cup sour cream','extra as needed');

m = new method('Refried Beans:');
	m.add('Heat oil in a saucepan over medium high heat. Add garlic and onion, sauté for 3 minutes.');
	m.add('Add remaining ingredients except sour cream and stir to combine. Add about &frac14; cup sour cream, stir, then add more to achieve your desired consistency. Once the beans are heated, remove from heat.');
	m.add('Warm tortillas, according to packet instructions.');
	m.add('Serve with Pork Carnitas , Refried Beans topped with grated cheese, coriander, lime, onion, tomato, avocado and Spicy Tomato Salsa on the side as the sauce!');

n = new notes();
	n.add('I like to make this with homemade chicken broth/stock instead of sour cream if I have it on hand. It has to be unsalted stock otherwise it will be too salty because store bought refried beans is already quite salty, which is why I use sour cream instead of store bought broth to loosen the thick gloop that comes out of the can to make it like what you get at restaurants.');

n = new nutrition();
	n.serve = '1 taco (without topping)';
	n.energy.cals = 160;
	n.fat.g = 4.1;
	n.sfat.g = 1.2;
	n.chol.mg = 46;
	n.Na.mg = 42;
	n.K.mg = 380;
	n.carbs.g = 13.1;
	n.fibre.g = 2.2;
	n.sugar.g = 1.8;
	n.protein.g = 17.5;
	n.vitA.IU = 500;
	n.vitC.mg = 11.6;
	n.Ca.mg = 30;
	n.Fe.mg = 1.1;
n.show();


