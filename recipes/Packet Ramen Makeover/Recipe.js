const recipeData = {"title":"Packet Ramen Makeover","version":"2.4.0","type":"Main","meal":["Main","Noodles"],"style":["Japanese","Asian"],"diet":[],"hero":[],"keyword":["Fast"]}

//Version 2.4.0





h = new header(`Packet Ramen Makeover`,`Main`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 1, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(1, ' packet instant ramen','note 1');

i = new ingredient('Stir Fry: ','(Note 2)');
	i.add(1, ' cup Chinese cabbage','chopped 2.5cm');
	i.add(0.5, ' carrot','sliced diagonally');
	i.add(3, ' shiitake mushrooms','sliced');
	i.add(0.25, ' cup bean sprouts');
	i.add(0.5, ' shallot','finely sliced, for garnish');
	i.add(1, ' clove garlic','minced');
	i.add(0.5, ' tnsp peanut oil');

i = new ingredient('Srit Fry Sauce:');
	i.add(0.5, ' tsp corn flour');
	i.add(1.5, ' tsp soy sauce');
	i.add(1.5, ' tsp Shaoxing wine','note 3');
	i.add(0.5, ' tsp sugar');
	i.add(1, ' dash of sesame oil','optional');
	i.add(3, ' tbsp water');

m = new method();
	m.add('Combine the sauce ingredients in a small bowl and mix well until there are no lumps of corn flour.');
	m.add('Cook the ramen as per packet instructions, using the soup stock packet that comes with the ramen. <note-ref>See note 4.</note-ref>');
	m.add('Heat oil in a wok, or frying pan, over high heat. Add the garlic and stir fry for 20 seconds until fragrant. <note-ref>Be careful not to burn it.</note-ref>');
	m.add('Add the carrots and mushrooms and stir fry for 30 seconds, then add the Chinese cabbage and srir fry for a further 30 seconds.');
	m.add('Add the sauce and cook for 30 seconds until it becomes thick and glossy.');
	m.add('Remove from heat and immediately add the bean sprouts and give a quick stir to coat in the sauce. Use the residual heat to slightly cook the bean sprouts.');
	m.add('Place the noodles and soup in a bowl, top with vegetables, garnish with shallots and serve immerdiately.');

n = new notes();
	n.add('My favourite instant ramen is Shin Ramyun which has quite a strong spicy soup flavour. It does not have a fishy, seafood or meat flavour.');
	n.add('You can use whatever vegetables you want, totaling around 2&frac12; cups, loosely packed, per packet of ramen. This is a good quantity for the amount of sauce this recipe makes.');
	n.shaoxing();
	n.add('I always reduce the cooking time of the noodles by a minute or two because the residual heat continues to cook it while it’s in the bowl and I find if I boil it for the full prescribed time per the packet, by the time I eat it, the noodles are a bit overcooked.');
		n.write('The sauce is not as salty as most stir fry sauces because the ramen soup stock has enough flavour so you only need a mild flavour for the topping.');

n = new nutrition();
	n.serve = 380;
	n.energy.cals = 611;
	n.fat.g = 23.7;
	n.sfat.g = 9.2;
	n.chol.mg = 0;
	n.Na.mg = 2611;
	n.K.mg = 561;
	n.carbs.g = 88.9;
	n.fibre.g = 4.1;
	n.sugar.g = 5.4;
	n.protein.g = 15.6;
	n.vitA.IU = 8250;
	n.vitC.mg = 73.4;
	n.Ca.mg = 100;
	n.Fe.mg = 3.4;
n.show();


