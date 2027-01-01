const recipeData = {"title":"Limoncello","version":"2.3.1","type":"Drink","meal":["Drink","Alcoholic","Liqueur"],"style":[],"diet":["Vegetarian","Vegan","Gluten Free","Lactose Free","Nut Free"],"hero":["Lemon","Vodka"],"keyword":["Set & Forget"]}

//Version 2.3.1






h = new header(`Limoncello`,`Drink`);
	h.add('Make up a batch of this boozy lemony drink - it’s great as a homemade gift or poured over ice cream');

i = new info('Prep Time', '15 min');

i = new info('Steep Time','2 weeks');

i = new serving('Yield',2, 'L');

i = new info('Derivative','BBC Good Food');

i = new ingredient();
	i.add(5, ' lemons','unwaxed');
	i.add(1000, 'ml vodka');
	i.add(750, 'g caster sugar');
	i.add(700, 'ml boiling water');

m = new method();
	m.add('Pare the zest from all the lemons, taking care not to include any white pith. Put the zest in a large clean jar and pour over the vodka. Cover with a tightly fitting lid and leave for a week, shaking the jar each day.');
	m.add('Put the sugar in a heatproof bowl and pour over the boiling water, stirring until the sugar has dissolved. Add the vodka and peels and leave for a further week, shaking the jar regularly.');
	m.add('Strain into decorative bottles, adding a few strips of lemon zest to each bottle.');

n = new notes();
	n.add('User Comments:');
		n.sub('This needs probably twice as many lemons ( let’s face it , our stuff is not the same as Sorrento lemons) ..definitely needs less sugarâ€¦not at all like limoncello');
		
n = new nutrition();
	n.serve = '25ml';
	n.energy.cals = 58;
	n.carbs.g = 8;
	n.sugar.g = 8;
n.show();


