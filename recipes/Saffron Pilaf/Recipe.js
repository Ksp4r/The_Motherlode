const recipeData = {"title":"Saffron Pilaf","version":"2.4.0","type":"Side","meal":["Side","Rice"],"style":["Spanish"],"diet":["Nut Free"],"hero":["Rice"],"keyword":["Fast","Simple"]}

//Version 2.4.0






h = new header(`Saffron Pilaf`);

i = new info('Style');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','30 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Taste.com.au');

i = new ingredient();
	i.add(60, 'ml olive oil');
	i.add(2, ' tbsp butter');
	i.add(2, ' brown onions','finely chopped');
	i.add(300, 'g Basmati rice','rinsed, drained');
	i.add(1, ' large pinch saffron threads');
	i.add(625, 'ml beef stock','or water');

m = new method();
	m.add('Heat olive oil and butter in a large, heavy-based saucepan over medium heat. Add onions and cook, stirring often, for 5 minutes or until soft.');
	m.add('Stir in the rice and saffron. Add beef stock or water and bring to a boil.');
	m.add('Reduce heat to medium-low and cook, covered, for 15 minutes ir until the liquid is absorbed.');
	m.add('Set aside, covered, for 5 minutes. Season with salt and pepper. Use a fork to separate the grains.');

n = new notes();
	n.add('');

n = new nutrition();
	n.energy.cals = 340;
	n.protein.g = 5.9;
	n.fat.g = 15.3;
	n.sfat.g = 4.8;
	n.carbs.g = 44;
	n.sugar.g = 0.6;
	n.fibre.g = 1.3;
	n.Na.mg = 210;
	n.Ca.mg = 28.9;
	n.K.mg = 311.3;
	n.Fe.mg = 1;
	n.vitA.IU = 50 / 0.3;
	n.vitC.mg = 2.7;
	n.vitE = 1.6;
	n.vitK = 6.3;
n.show();


