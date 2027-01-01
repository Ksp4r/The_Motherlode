const recipeData = {"title":"Lemon Cheesecake Mousse","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Nut Free","Gluten Free"],"hero":["Lemon"],"keyword":["No Cooker"]}

//Version 2.3.1






h = new header(`Lemon Cheesecake Mousse`,`Dessert`);
	h.add('he perfect fluffy lemon dessert! This mousse is lighter than cheesecake, but still tastes like a fresh slice from your favorite NYC eatery.');

i = new info('Prep Time', '15 min');

i = new info('Set Time','2 hrs');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Stacie Vaughan');

i = new ingredient();
	i.add(85, 'g lemon jelly');
	i.add(0.5, ' cup boiling water');
	i.add(225, 'g cream cheese','softened');
	i.add(0.5, ' cup cold water');
	i.add(1, ' cup' + lnk('Stabilized Whipped Cream'),'extra to garnish');
	i.add('Mixed berries','to garnish');

m = new method();
	m.add('Add lemon jelly to a bowl and pour in the boiling water. Stir until Jello is completely dissolved.');
	m.add('Pour jelly mixture into a blender. Add in cream cheese and cold water and blend for 1 minute or until smooth.');
	m.add('Pour mixture into a large bowl and add in whipped cream. Mix together until well blended and smooth.');
	m.add('Spoon into 6 dessert dishes. Place in the fridge for 2 hours. When ready to serve, top with mixed berries and whipped cream.');

n = new nutrition();
	n.energy.cals = 245;
	n.fat.g = 16.5;
	n.sfat.g = 9.3;
	n.chol.mg = 49.7;
	n.Na.mg = 529.2;
	n.carbs.g = 23;
	n.fibre.g = 0.8;
	n.sugar.g = 6.6;
	n.protein.g = 2.7;
n.show();


