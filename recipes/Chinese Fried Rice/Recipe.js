const recipeData = {"title":"Chinese Fried Rice","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chinese Fried Rice`,`Main`,`This is a simple, traditional Chinese Fried Rice recipe by Kylie Kwong, Australia’s most well known Chinese Chef. The key to an authentic tasting fried rice like you get at proper Chinese restaurants is the Sauce, using day old or cold fresh cooked rice and ensuring you don’t overcrowd the wok, causing the rice to stew instead of stir fry! Feel free to add more vegetables (not too much otherwise the sauce will thin out) or substitute the prawns with other proteins.`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 3, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(1, ' tbsp + 2 tbsp peanut/vegetable oil<note-ref>, divided');
	i.add(2, ' eggs<note-ref>, lightly beaten');
	i.add(0.75, ' cup bacon<note-ref>, excess fat trimmed, chopped');
	i.add(2, ' cloves garlic<note-ref>, minced');
	i.add(3, ' tsp ginger<note-ref>, minced');
	i.add(0.75, ' cup onion<note-ref>, finely chopped');
	i.add(1, ' tbsp Shaoxing wine<note-ref>, note 2');
	i.add(0.5, ' tsp sugar');
	i.add(150, 'g small shrimp/prawns<note-ref>, cooked and peeled, note 3');
	i.add(3, ' cups cooked long grain white rice<note-ref>, refrigerated overnight, note 4');
	i.add(3, ' scallions<note-ref>, thinly sliced');

i = new ingredient('Sauce:');
	i.add(1, ' tbsp oyster sauce');
	i.add(1.5, ' tbsp soy sauce<note-ref>, light/all-purpose, note 5');
	i.add(0.5, ' tsp sesame oil<note-ref>, toasted');

m = new method('');
	m.add('Mix together Sauce ingredients, set aside.');
	m.add('Heat 1 tbsp oil in a wok (or heavy based skillet/fry pan) over medium heat. Add eggs and cook until scrambled, then remove onto plate.');
	m.add('Increase heat to high and add bacon. Cook until golden, then remove onto plate with egg - about 2 minutes.');
	m.add('Drain off excess bacon fat.');
	m.add('Add remaining 2 tbsp oil, garlic and ginger. (Note 5) Return wok to stove on high heat. Stir fry as it comes up to heat, don’t let it burn. When garlic starts to sizzle, add onion and stir fry for 2 minutes until golden.');
	m.add('Add Chinese wine and sugar and let it simmer rapidly, stirring, for 20 seconds, until mostly evaporated.');
	m.add('Add prawns/shrimp and stir fry for 1 minute to heat through (if pre-cooked, cook longer to cook if raw).');
	m.add('Add rice, Sauce, eggs, bacon and all but 2 tbsp of shallots/scallions. Stir fry for 2 minutes until rice is hot - around 2 minutes.');
	m.add('Transfer to serving plate, sprinkle with remaining scallions and serve.');

n = new notes();
	n.add('The original recipe uses Chinese Sausage, but Kylie recommends bacon as a substitute and that’s what I usually use, though Chinese Sausage is available in vacuum sealed packets in Asian section of large supermarkets. The flavour it adds to the fried rice is very similar.');
	n.add('The Chinese cooking wine is key to this recipe. You can substitute with dry sherry for Japanese cooking sake. If you Can’t consume alcohol, as a last resort, substitute with chicken broth/chicken stock.');
	n.add('Ordinarily whenever I cook shrimp/prawns, I use fresh raw ones I peel myself. This is one of the rare occasions when I buy already cooked and peeled prawns - because the best ones to use are small prawns and they are a PAIN to peel myself! Cooked prawns, at least in Australia, from good fish mongers are really great quality because they are often cooked on the fishing boat the minute they are caught. Now that’s fresh cooking!');
	n.add('Please ensure you use day old or at least refrigerator cold freshly cooked rice - this is key! If making this with freshly cooked rice, spread it out on a baking tray then refrigerate until cold. Long grain rice is the authentic rice to use for fried rice. Medium grain will be ok but will be a bit stickier. Short grain rice, risotto, basmati or jasmine rice are not suitable. Brown rice will be ok but will have a nutty flavour from the rice.3 cups may not sound like a lot of rice but once you stir fry it, it fluffs up and makes lots more than you expect!');
	n.add('You can use light soy sauce or all purpose soy sauce. Dark soy sauce is not suitable for this recipe.');

n = new nutrition();
	n.energy = '522cal';
	n.protein.v = '19.2g';
	n.fat.v = '30.1g';
	n.sfat.v = '7.5g';
	n.chol.v = '142mg';
	n.carbs.v = '42.5g';
	n.sugar.v = '2.2g';
	n.fibre.v = '1.5g';
	n.Fe.rdi = '19%';
	n.Na.v = '1,227mg';
	n.K.v = '356mg';
	n.Ca.rdi = '5%';
	n.vitA.rdi = '6%';
	n.vitC.rdi = '8%';
n.show();
	


