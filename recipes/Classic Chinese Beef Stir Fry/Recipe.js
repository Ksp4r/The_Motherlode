const recipeData = {"title":"Classic Chinese Beef Stir Fry","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Classic Chinese Beef Stir Fry`,`Main`);
	h.add('Made with a classic Chinese stir fry sauce, this is a great recipe to use up whatever leftover greens you have in the fridge! Instead of making this Sauce, you can use ' + lnk('Chinese Stir Fry Sauce','Chinese Stir Fry Sauce.') + ' If using economical beef, consider tenderising it ' + lnk('Velveting Beef','The Chinese way') + '.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '8 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Stir Fry:');
	i.add(4, ' tbsp peanut oil');
	i.add(2, ' cloves garlic<note-ref>, crushed</note-ref>');
	i.add(400, 'g beef<note-ref>, thinly sliced, note 4</note-ref>');
	i.add(1, ' small yellow, brown or white onion<note-ref>, sliced</note-ref>');
	i.add(1, ' red capsicum<note-ref>, sliced</note-ref>');
	i.add(2, ' small carrots<note-ref>, halved lengthwise and sliced thinly on the diagonal</note-ref>');
	i.add(6, ' baby bok choy<note-ref>, quartered lengthwise</note-ref>');
	i.add(4, ' stems scallion/shallots<note-ref>, cut into 3cm pieces</note-ref>');

i = new ingredient('Sauce:');
	i.add(6, ' tsp cornstarch + 4 tbsp water<note-ref>, mixed</note-ref>');
	i.add(4, ' tbsp soy sauce<note-ref>, note 2</note-ref>');
	i.add(2, ' tbsp oyster sauce');
	i.add(4, ' tbsp Shaoxing wine<note-ref>, note 3</note-ref>');
	i.add(2, ' tsp sugar');
	i.add(1, ' tsp sesame oil<note-ref>, optional</note-ref>');
	i.add(1, ' dash of black pepper');
	i.add(2/3, ' cup water');

i = new ingredient('To Serve:');
	i.add('Steamed white rice');
	i.add('Sesame seeds<note-ref>, optional</note-ref>');
	i.add('Fresh cilantro or coriander<note-ref>, optional</note-ref>');

m = new method('');
	m.add('Combine the cornstarch and 4 tbsp of water in a small bowl, mix until smooth.');
	m.add('Mix in remaining Sauce ingredients.');
	m.add('Place the beef and 4 tbsp of Sauce in a bowl and mix gently. Set aside for 15 minutes.');
	m.add('Add the remaining water into the remaining Sauce. Set aside.');
	m.add('Heat oil in wok over high heat. Add garlic and cook for 15 seconds.');
	m.add('Add onion and cook for 1 minute.');
	m.add('Add the beef and cook until it changes colour from red to light brown but not cooked through.');
	m.add('Add bell pepper and carrots and stir fry for 30 seconds. Add Sauce and cook for further 30 seconds.');
	m.add('Add bok choy and scallions/shallots and cook for a further 1 minute until the Sauce is thickened. Remove from heat immediately.');
	m.add('Serve immediately with rice - or for a low carb, low cal option, try ' + lnk('Cauliflower Rice','Cauliflower Rice!') + ' Garnish with sesame seeds and cilantro, if using.');

n = new notes();
	n.label('Shortcut:');
	n.add('Instead of making this Sauce for this recipe, you can skip the first 2 steps and use 5 tbsp of ' + lnk('Chinese Stir Fry Sauce','Chinese Stir Fry Sauce.') + ' Add the same quantity of water specified in this recipe and follow all other directions in this recipe.');
	n.add('Please use ordinary all-purpose soy sauce for this. I use Kikkoman. Do not use light soy sauce (too salty) or dark soy sauce (too thick).');
	n.add('Shaoxing cooking wine is an essential ingredient for real stir fry sauces. The alcohol cooks out. However, if you cannot get it, substitute with mirin or chicken broth.');
	n.add('As with all stir fries, this cooks very quickly so you need to use a decent cut of beef for it. Rump, flank, sirloin, t-bone and scotch fillet are excellent for this recipe.');
	n.add('Slice the beef against the grain. When you look at the beef, you will notice that the fibres are mostly going in one direction. Place the beef in front of you so the fibres are going left to right, then cut perpendicular to the direction of the fibres. Cutting it this way makes the beef more tender!');
	n.add('Slow cooking cuts, like chuck, are not suitable unless they are ' + lnk('Velveting Beef','Velveted') + '.');

n = new nutrition();
	n.serve = '218g';
	n.energy = '371cal';
	n.protein.v = '33.9g';
	n.fat.v = '20.8g';
	n.sfat.v = '4.4g';
	n.chol.v = '74mg';
	n.carbs.v = '14g';
	n.sugar.v = '5.8g';
	n.fibre.v = '2g';
	n.Fe.rdi = '11%';
	n.Na.v = '1,028mg';
	n.K.v = '228mg';
	n.Ca.rdi = '4%';
	n.vitA.rdi = '121%';
	n.vitC.rdi = '69%';
n.show();
	


