const recipeData = {"title":"Fried Breaded Fish","version":"2.4.0","type":"Main","meal":["Main"],"style":["British"],"diet":["Keto","Low Carb"],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Fried Breaded Fish`);
	h.add(`This easy keto-fried fish recipe is breaded and crumbed with the best low-carb ingredients. It is easy to make and affordable, so it fits your budget. This low-carb breaded fish is one of our most popular recipes amongst keto seafood lovers. This keto crumbed fish is deep fried, but you can also shallow fry it in one pan.`);

new info('Style');

new info('Prep Time', '10 min');

new info('Cook Time', '10 min');

new serving('Yield', 4, 'Serves');

new info('Derivative',`My Keto Kitchen`);

i = new ingredient();
	i.add(1, ' egg');
	i.add(0.5, ' cup Almond flour');
	i.add(30, 'g Parmesan Cheese','finely grated');
	i.add(1, ' tbsp dried parsley');
	i.add(1, ' lemon','zested');
	i.add(0.5, ' tsp salt');
	i.add(0.25, ' tsp pepper');
	i.add(4, ' fillets white fish');
i.add(150g each');
	i.add('Oil','for frying');

m = new method();
	m.add(`Heat a deep fryer to 180&deg;C. Crack the egg into a bowl and whisk well.`);
	m.add(`In another bowl, add the almond flour, parmesan, parsley, lemon zest, salt and pepper and mix well.`);
	m.add(`Dip the fish into the egg, then press into the breading. <note-ref>For a thicker crust, dip the breaded fish into the egg and breading a second time.<note-ref>`);
	m.add(`Genlty add the fish to the hot oil and cook for 4 - 7 minutes until golden brown and cooked through. Drain off the excess oil`);
	m.add(`Serve with ${lnk('Keto Coleslaw')}, lemon wedges and ${lnk('Keto Tartar Sauce')}`);

n = new nutrition();
	n.serve = '150g';
	n.energy.cals = 326;
	n.carbs.g = 4;
	n.protein.g = 35;
	n.fat.g = 19;
	n.sfat.g = 4;
	n.chol.mg = 144;
	n.Na.mg = 495;
	n.K.mg = 637;
	n.fibre.g = 2;
	n.sugar.g = 1;
	n.vitA.IU = 2000;
	n.vitC.mg = 2;
	n.Ca.mg = 149;
	n.Fe.mg = 1;
	n.show();


