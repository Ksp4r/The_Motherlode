const recipeData = {"title":"One pot Chicken, Vegetable & Parmesan Orzo","version":"2.4.0","type":"Main","meal":["Main","Pasta"],"style":[],"diet":["Nut Free"],"hero":["Chicken Breast"],"keyword":["All in One","Fast","Simple"]}

//Version 2.4.0






h = new header(`One pot Chicken, Vegetable & Parmesan Orzo`,`Main`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(1, ' tbsp olive oil');
	i.add(2, ' cloves garlic','minced');
	i.add(0.5, ' onion','diced');
	i.add(250, 'g chicken breast / thigh','cut in bite-sized pieces');
	i.add(2.5, ' cups frozen diced vegetables','any kind');
	i.add(1.5, ' cups orzo','note 1');
	i.add(1.5, ' tbsp flour');
	i.add(565, 'ml milk');
	i.add(500, 'ml chicken / vegetable stock','low sodium');
	i.add(3, ' cups baby spinach','packed');
	i.add(75, 'g parmesan','grated');
	i.add('Salt and pepper','to taste');

i = new ingredient('To Serve:');
	i.add('Extra Parmesan');
	i.add('Parsley / chives','optional');

m = new method();
	m.add('Heat oil in a large pan over high heat. <note-ref>Make sure the pan is reasonably deep – around 5cm or more. Otherwise, use a large pot.</note-ref>');
	m.add('Add garlic and onion, cook for 1 minute.');
	m.add('Add chicken, sprinkle with salt and pepper then cook for 2 minutes until cooked on the outside (raw inside).');
	m.add('Add frozen vegetables (still frozen ok) and flour, stir until flour is incorporated.');
	m.add('Add orzo, stock and milk, then stir well.');
	m.add('Bring to simmer then adjust heat so it’s bubbling gently. Cook, uncovered, for 7 minutes, stirring every now and then, until risoni is almost tender (still quite soupy at this stage).');
	m.add('Add parmesan and spinach. Stir through, then add salt and pepper to taste.<note-ref>Consistency should be like a loose risotto, it absorbs liquid and thickens quite quickly when serving. Nice and creamy.</note-ref>');
	m.add('Serve, garnished with parsley and more parmesan.');

n = new notes();
	n.add('Orzo is a rice shaped pasta. Brilliant for quick meals because it cooks in about 8 minutes! 7 minutes on the stove, then while it’s being finished off.');
	n.add('Feel free to switch the frozen veg with fresh. I used frozen for convenience because this is a handy super quick meal.');
	n.add('Leftovers will keep for a few days – but note that leftover pasta is never quite as saucy. ');

n = new nutrition();
	n.serve = 558;
	n.energy.cals = 536;
	n.caarbs = 64.5;
	n.protein.g = 36.9;
	n.fat 15;
	n.sfat.g = 5.2;
	n.chol.mg = 67;
	n.Na.mg = 858;
	n.K.mg = 608;
	n.fibre.g = 5.3;
	n.vitA.IU = 7300;
	n.vitC.mg = 94.1;
	n.Ca.mg = 380;
	n.Fe.mg = 3.8;
n.show();


