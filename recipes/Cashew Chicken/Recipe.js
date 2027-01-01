const recipeData = {"title":"Cashew Chicken","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Lactose Free"],"hero":["Chicken Thigh","Cashew"],"keyword":[]}

//Version 2.3.1






h = new header(`Cashew Chicken`,`Main`);
	h.add('The soft, creamy crunch of cashews is a perfect addition to this saucy chicken stir fry! Truly stacks up to your favourite take out - read the glowing reviews! If using breast, consider tenderising it ' + lnk('Velveting Chicken','The Chinese Way') + '.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','6 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Sauce:');
	i.add(1, ' tbsp cornflour');
	i.add(3, ' tbsp all-purpose / light soy sauce','Note 1');
	i.add(1.5, ' tbsp Shaoxing wine','Note 2');
	i.add(3, ' tbsp oyster sauce');
	i.add(2, ' tsp sesame oil');
	i.add('Dash of white pepper');

i = new ingredient('Stir Fry:');
	i.add(500, 'g chicken thigh','2.5cm pieces, skinless and boneless, Note 3');
	i.add(2, ' tbsp peanut / vegetable oil');
	i.add(2, ' cloves garlic','minced');
	i.add(0.5, ' yellow / brown / white onion');
i.add(1.75cm pieces');
	i.add(1, ' green capsicum','2cm pieces');
	i.add(6, ' tbsp water');
	i.add(0.75, ' cup roasted cashews','unsalted');

m = new method('');
	m.add('Mix cornflour and soy sauce until there’s no lumps. Then add remaining Sauce ingredients and mix.');
	m.add('Transfer 2 tbsp Sauce to chicken, mix to coat. allow to marinate for 10 minutes.');
	m.add('Heat oil over high heat in a wok or heavy based skillet. Add the garlic and onion, cook for 1 minute.');
	m.add('Add chicken and cook for 2 minutes. Add capsicum and cook for 1 minute.');
	m.add('Add sauce and water. Bring to simmer and cook, stirring, for 1 minute or until Sauce thickens.');
	m.add('Stir through cashews, remove from stove. Serve immediately with rice - or for a low carb, low cal option, try Cauliflower Rice!');

n = new notes();
	n.add('Use only ordinary all purpose or light soy sauce. Do not use dark soy sauce - flavour is too strong and sauce will be very dark.');
	n.add('Substitute Shaoxing wine with Mirin or dry sherry (near perfect subs). If you can’t consume alcohol, use low sodium chicken broth in place of the cooking wine in the sauce AND in place of the water.');
	n.add('I prefer making this with thigh because it’s juicier, but it can be made with breast or tenderloin. If using breast, option to tenderise using the Chinese method so it’s super tender and juicy like you get at Chinese restaurants.');
	n.add('Leftovers will keep in the fridge for 3 to 4 days. I don’t recommend freezing - sauces thickened with cornflour/cornstarch tend to become watery if frozen. But other than sauce thickness, flavour holds up just fine!');

n = new nutrition();
	n.energy.cals = 559;
	n.protein.g = 26;
	n.fat.g = 41;
	n.sfat.g = 9;
	n.chol.mg = 122;
	n.carbs.g = 21;
	n.sugar.g = 6;
	n.fibre.g = 1;
	n.Fe.mg = 2.8;
	n.Na.mg = 1.3;
	n.K.mg = 512;
	n.Ca.mg = 34;
	n.vitA.IU = 1030;
	n.vitC.mg = 39.4;
n.show();



