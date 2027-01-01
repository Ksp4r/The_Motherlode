const recipeData = {"title":"Mexican Fried Rice","version":"2.3.1","type":"Side","meal":["Side","Main","Rice"],"style":[],"diet":["Gluten Free","Nut Free"],"hero":["Beans","Corn"],"keyword":["Fast","Simple","All in One"]}

//Version 2.3.1






h = new header(`Mexican Fried Rice`,`Side`);
	h.add('Super fast, super versatile, super tasty - a super mid week meal to add to your rotation! Feel free to substitute the ingredients with whatever you have on hand, including adding proteins - any shredded or diced meat would be a great addition. The key to keeping it "Mexican" is the enchilada sauce and the spices.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '5 min');

i = new serving('Yield', 2, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(2, ' tbsp olive oil');
	i.add(2, ' large cloves garlic','minced');
	i.add(2, ' white / brown onions','diced');
	i.add(2, ' cups red capsicum','diced');
	i.add(2, ' cups black beans','drained');
	i.add(2, ' cups corn kernals','drained');
	i.add(8, ' cups cooked rice','note 1');
	i.add(3, ' cups protein','optional, chicken / pork / beef, shredded or diced');
	
i = new ingredient('Sauce:');
	i.add(0.75, ' cup ' + lnk('Enchilada Sauce'));
	i.add(4, ' tbsp water');
	i.add(1, ' tsp cumin');
	i.add(0.5, ' tsp chilli powder','adjust to taste');
	i.add(1, ' tsp paprika');
	i.add(2, ' tsp salt');
	i.add('Black pepper');

m = new method();
	m.add('Combine the sauce ingredients in a small bowl and mix.');
	m.add('Heat the oil in a pan over high heat. Add garlic and cook for 10 seconds until fragrant. <note-ref>If you are using uncooked protein, add it and sauté until just cooked through.</note-ref>');
	m.add('Add the black beans and corn. <note-ref>If you are using cooked protein, add it here.</note-ref> Cook for 1 minute just to heat through.');
	m.add('Add the rice and sauce and stir quickly to coat the rice evenly. Check seasoning and add salt as required.');
	m.add('Season with black pepper and serve immediately.');

n = new notes();
	n.add('This dish is best made with leftover rice made at least 6 hours or so ago, preferably the day before. It can also be made with freshly cooked rice but it will be harder to toss the Sauce through evenly as the rice will be harder to break up.');
	n.add('To make this ahead:'); 
		n.sub('Cook the onion, garlic, bell pepper and meat (if using), then remove from heat and allow to cool.');
		n.sub('Pour into a ziplock bag alone with all the other ingredients, except the enchilada sauce, water and rice.');
		n.sub('To cook, thaw the ingredients, heat 1 tbsp olive oil in a pan over high heat, add the ingredients first and cook until heated through and excess water is evaporated.');
		n.sub('Add the rice and enchilada sauce and cook as per the recipe. I also recommend using frozen rather than canned corn kernels.');

n = new nutrition();
	n.serve = 316;
	n.energy.cals = 438;
	n.fat.g = 6.4;
	n.sfat.g = 1.1;
	n.Na.mg = 398;
	n.K.mg = 721;
	n.carbs.g = 85.1;
	n.fibre.g = 9.5;
	n.sugar.g = 3.6;
	n.protein.g = 12.6;
	vitA = '17% ';
	vitC = '56% DT';
	n.Ca.v = '9% ';
	n.Fe.v = '101% ';
n.show();


