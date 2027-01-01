const recipeData = {"title":"Chop Suey Stir Fry","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chop Suey Stir Fry`,`Main`,`The essential ingredient for a great Chop Suey sauce is Chinese cooking wine. All Chinese restaurants use it! See notes for subs if you Can’t get your hands on it. Veggie loaded, light on the meat, this is healthy and adaptable to whatever you’ve got in your fridge!`);

i = new info('Prep Time', '9 min');

i = new info('Cook Time', '6 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Stir Fry:');
	i.add(360, 'g chicken rbeast<note-ref>, thinly sliced, ' + lnk('Velveting Chicken','velveted') + ' if preferred');
	i.add(3, ' tbsp oil');
	i.add(4, ' cloves garlic<note-ref>, finely chopped');
	i.add(1, ' white/brown/yellow onion<note-ref>, sliced');
	i.add(12, '12 stems choy sum<note-ref>, trim ends, cut into 7cm pieces, stems and leaves separated');
	i.add(2, ' medium carrots<note-ref>, peeled, cut into 3cm pieces, sliced thinly');
	i.add(1, ' cup mushrooms<note-ref>, sliced, shiitake is authentic but any will do');
	i.add(2, ' cups bean sprouts');

i = new ingredient('Sauce:');
	i.add(2, ' tbsp cronstarch');
	i.add(3, ' tbsp light soy sauce<note-ref>, note 2');
	i.add(2, ' tbsp oyster sauce<note-ref>, note 3');
	i.add(2, ' tbsp Shaoxing wine<note-ref>, note 4');
	i.add(1, ' tsp sesame oil<note-ref>, optional');
	i.add(1, ' dash of white pepper<note-ref>, or black');
	i.add(370, 'ml water');

m = new method('Sauce:');
	m.add('Place cornflour and soy sauce in a bowl. Mix until lump free. Then add remaining Sauce ingredients and stir.<note-ref>Note 1');

m = new method('Stir Fry:');
	m.add('Heat oil in a wok or skillet over high heat. Add garlic, stir quickly, then add onion, Cook for 1 minute, moving constantly, until onion is starting to wilt.');
	m.add('Add chicken, cook for 1 minute until the surface changes from pink to white.');
	m.add('Add choy sum stems, carrot and mushrooms. Stir fry for 1 minute.');
	m.add('Add choy sum leaves, bean sprouts and Sauce. Stir fry for 1 to 2 minutes until the Sauce thickens to a thick syrup consistency. Vegetables should still be tender/crisp, not soggy and soft.');
	m.add('Serve immediately with rice (for low carb, low cal option, try ' + lnk('Cauliflower Rice','Cauliflower Rice!') + ')');

n = new notes();
	n.add('Try replacing the sauce with 4 tbsp ' + lnk('Chinese Stir Fry Suace','Chinese Stir Fry Suace') + ', &frac34; tsp cornstarch and &frac34; cup water.');
	n.add('Light soy sauce is what keeps the sauce colour clear-ish. You can use ordinary all purpose soy sauce and it will pretty much look the same. If you use dark soy sauce, reduce to 1 tbsp. It will still be tasty but the sauce will be super dark brown and a stronger soy flavour.');
	n.add('Substitute oyster sauce with Vegetarian Oyster Sauce (available at some large grocery stores) for vegetarian / shellfish free option.');
	n.add('Shaoxing is essential in Chinese cooking, used by every Chinese restaurant. Dry sherry is the closest substitute, followed by mirin and cooking sake. For non-alcoholic, use chicken broth instead of water in the sauce.');
	n.add('No need to marinate the chicken for this recipe because it’s sliced thinly and tHere’s plenty of sauce!');

n = new nutrition();
	n.energy = '298cal';
	n.protein.v = '25g';
	n.fat.v = '14g';
	n.sfat.v = '9g';
	n.chol.v = '57mg';
	n.carbs.v = '18g';
	n.sugar.v = '5g';
	n.fibre.v = '4g';
	n.Fe.v = '3.4mg';
	n.Na.v = '1,112mg';
	n.K.v = '1,071mg';
	n.Ca.v = '103mg';
	n.vitA.v = '12,155IU';
	n.vitC.v = '34.3mg';
n.show();
	


