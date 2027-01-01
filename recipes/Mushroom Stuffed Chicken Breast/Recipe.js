const recipeData = {"title":"Mushroom Stuffed Chicken Breast","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Gluten Free","Nut Free"],"hero":["Mushroom","Chicken Breast"],"keyword":["All in One"]}

//Version 2.3.1






h = new header(`Mushroom Stuffed Chicken Breast`,`Main`);
	h.add('These juicy chicken breasts are stuffed with garlicky mushrooms, spinach leaves and a blanket of oozing melted cheese. Simple to make with just a few ingredients, this is how to transform chicken breast from ho-hum into "ohhh yum!"');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(4, ' x 220g chicken breasts','skinless, boneless, note 1');
	i.add(1.5, ' tsp salt');
	i.add(0.5, ' tsp pepper');
	i.add(60, 'g unsalted butter');
	i.add(400, 'g mushrooms','sliced 3mm');
	i.add(4, ' cloves garlic','finely minced');
	i.add(1, ' tsp thyme leaves','note 2');
	i.add(4, ' cups baby spinach','note 3');
	i.add(160, 'g mozzarella','sliced, or other melting cheese');
	i.add(2, ' tbsp olive oil');

m = new method();
	m.add('preheat oven to 200&deg;C. cut pockets into each chicken breast, being sure not to cut all the way through. <note-ref>Cut on the side with the fold in the meat, to keep the smooth side intact.</note-ref>');
		m.active.append(helper('Chicken Pocket.webp','image'));
	m.add('Season the inside and outside of the chicken with half the salt and pepper.');
	m.add('Melt butter in a heavy based oven proof skiller over high heat. Add mushrooms and cook for 3 minutes uintil they start to turn pretty golden. Add the garlic, thyme and remaining salt and pepper and continue cooking for a further 2 minutes until mushrooms are nice and golden.');
	m.add('Add the baby spinach and stir for 30 seconds until wilted. Stuff the mushroom mixture into the pocket of each chicken breast, then top with cheese.');
	m.add('Seal the chicken with toothpicks as bes you can. <note-ref>It doesn’t need to be fully sealed, just mostly sealed is fine.</note-ref>');
	m.add('Give the pan a quick wipe down with paper towels. Heat oil over medium high heat and sear each side of the chicken breast for 1&frac12; minutes until golden.');
	m.add('Transfer the skillet to the oven and bake for 15 minutes until the internal temperature of the chicken is 65&deg;C. <note-ref>The chicken flesh, not the mushroom filling.</note-ref>');
	m.add('Transfer onto a plate, loosely cover with foil and rest for 5 minutes. Serve with easy ' + lnk('Creamy Baked Lemon & Herb Risotto') + ' and baby spinach.');

n = new notes();
	n.add('Chicken breast is required for this recipe as it’s the right shape to cut pockets and the right size to hold enough filling. Recipe won’t work with thighs or other cuts of chicken.');
	n.add('Substitute baby spinach with chopped / sliced English spinach, silverbeet / Swiss chard, kale or even cabbage.');

n = new nutrition();
	n.serve = '1 breast';
	n.energy.cals = 575;
	n.carbs.g = 7;
	n.protein.g = 60;
	n.fat.g = 34;
	n.sfat.g = 15;
	n.chol.mg = 205;
	n.Na.mg = 1409;
	n.K.mg = 1352;
	n.fibre.g = 2;
	n.sugar.g = 3;
	n.vitA.IU = 3550;
	n.vitC.mg = 15;
	n.Ca.mg = 258;
	n.Fe.mg = 3;
n.show();


