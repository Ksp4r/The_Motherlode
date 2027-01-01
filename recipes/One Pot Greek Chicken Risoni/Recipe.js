const recipeData = {"title":"One Pot Greek Chicken Risoni","version":"2.3.1","type":"Main","meal":["Main","Pasta"],"style":[],"diet":["Nut Free"],"hero":["Chicken Thigh","Risoni"],"keyword":["All in One"]}

//Version 2.3.1






h = new header(`One Pot Greek Chicken Risoni`,`Main`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time','35 min');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Lemon Garlic Chicken:');
	i.add(500, 'g chicken thigh','boneless, skinless, 2cm pieces');
	i.add(2, ' cloves garlic','finely minced');
	i.add(1, ' tbsp dried oregano');
	i.add(1, ' tbsp olive oil');
	i.add(0.5, ' tbsp lemon juice');
	i.add(1, ' tsp lemon zest');
	i.add(0.5, ' tsp salt');
	i.add(0.5, ' tsp pepper');

i = new ingredient('Garnish:');
	i.add(2, ' tbsp lemon juice');
	i.add(100, 'g greek feta','crumbled');
	i.add('Fresh oregano leaves','optional');

i = new ingredient('Risoni:');
	i.add(1, ' + 1 tbsp olive oil','separated');
	i.add(2, ' cloves garlic','minced');
	i.add(1, ' small onion','finely chopped');
	i.add(2, ' zucchini','or 1 large, cubed 1cm, note 1');
	i.add(1, ' red capsicum','cubed 1cm, note 1');
	i.add(1, ' tbsp dried oregano');
	i.add(625, 'ml chicken broth','low sodium');
	i.add(400, 'g crushed tomato');
	i.add(1, ' tbsp tomato paste');
	i.add(300, 'g risoni','note 2');
	i.add(1, ' punnet cherry tomato');
	i.add(1, ' tsp cooking salt');
	i.add(0.5, ' tsp black pepper');

m = new method('Prepare the Chicken:');
	m.add('Combine Marinated Chicken ingredients in a bowl and set aside for marinate for 20 minutes. <note-ref>Can also be marinated overnight, or skipped if in a hurry.</note-ref>');
	m.add('Preheat the oven to 180&deg;C.');
	m.add('Heat 1 tbsp olive oil in a a large oven proof skillet or pot over high heat. <note-ref> See note 3.</note-ref> Cook chicken until lightly browned but still pink inside. Remove from skillet.');
	m.add('Add the garlic, onion and remaining olive oil. Saute for 1 minute, then add zucchini and capsicum and cook for 2 minutes.');
	m.add('Add the risoni, oregano, chicken broth, tomato, tomato paste, salt and pepper and stir in. Scatter chicken and cherry tomatoes across the surface.');
	m.add('Once the liquid comes to a simmer, transfer to the oven and bake, uncovered, for 15 minutes, or until risoni is just cooked. <note-ref>Tender but still firm. There may be liquid on the surface still, that’s good!</note-ref>');
	m.add('Remove from oven and drizzle with lemon juice. Garnish with feta and fresh oregano leaves, then serve.');

n = new notes();
	n.add('Any sauté-able vegetables will work great here. Beans, carrots, celery, small bits of cauliflower or broccoli, even diced frozen veg.');
	n.add('Risoni, also known as orzo, is rice shaped small pasta sold in the pasta aisle, same price as spaghetti etc. Tastes like risotto, but much faster to cook!');
	n.add('I used a 30cm non stick skillet. 28cm deep skillet works too, any smaller and you’ll need to be careful, the liquid may overflow when transferring to oven. Else, use a large pot!');
	n.add('Risoni cooks very quickly! So transfer it to the oven as soon as it starts simmering on the stove, otherwise it will overcook by the time the bake is finished, since it cooks faster on the stove than the oven.');
		n.write('Check it after 15 minutes see if the risoni is done. Don’t worry if it’s done and it’s still quite saucy – that’s a GOOD thing! The liquid evaporates quite quickly while serving.');
	n.add(' Leftovers will keep for 3 days in the fridge, though it won’t be as oozy as the risoni absorbs the sauce. Resurrect with a splash of water, and microwave.');

n = new nutrition();
	n.energy.cals = 575;
	n.carbs.g = 53;
	n.protein.g = 29;
	n.fat.g = 29;
	n.sfat.g = 8;
	n.chol.mg = 101;
	n.Na.mg = 1174;
	n.K.mg = 1086;
	n.fibre.g = 6;
	n.sugar.g = 11;
	n.vitA.IU = 1528;
	n.vitC.mg = 69;
	n.Ca.mg = 211;
	n.Fe.mg = 4;
n.show();


