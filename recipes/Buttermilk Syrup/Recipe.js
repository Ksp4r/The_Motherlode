const recipeData = {"title":"Buttermilk Syrup","version":"1.0.0","type":"Condiment","meal":["Condiment"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Buttermilk Syrup`,`Condiment`);
	h.add('Easy to make and unbelievably tasty, Buttermilk Syrup is a stack of pancake’s perfect match. This simple homemade pancake syrup is only 5 ingredients and takes a couple of minutes!');

i = new info('Prep Time', '1 min');

i = new info('Cook Time','4 min');

i = new serving('Yield', 16, 'Serves');

i = new info('Derivative','Shugary Sweets');

i = new ingredient('');
	i.add(1, ' cup sugar');
	i.add(0.5, ' cup ' + lnk('Buttermilk'));
	i.add(0.5, ' cup unsalted butter');
	i.add(1, ' tsp vanilla extract');
	i.add(1, ' tsp bicarb soda');

m = new method('');
	m.add('In a medium saucepan over medium heat, combine sugar, buttermilk, and butter. Cook until mixture boils, then boil for 1 full minute.');
	m.add('Remove from heat and add in vanilla and bicarb soda. The mixture will foam and bubble. Enjoy over pancakes.');

n = new notes();
	n.add('Your homemade buttermilk syrup will keep well stored tightly covered in the fridge for up to 2 weeks. I like to keep it in a mason jar with the lid screwed on or in a tupperware container.');
	n.add('Reheat for a few seconds in the microwave to soften and warm the syrup again before serving. You can also transfer it back to a small saucepan to reheat for a minute or so on the stove top, just be careful not to bring it to a boil again.');

n = new nutrition();
	n.serve = '1 tbsp';
	n.energy.cals = 103;
	n.carbs.g = 13;
	n.fat.g = 6;
	n.sfat.g = 4;
	n.chol.mg = 16;
	n.Na.mg = 94;
	n.sugar.g = 13;
n.show();
	


