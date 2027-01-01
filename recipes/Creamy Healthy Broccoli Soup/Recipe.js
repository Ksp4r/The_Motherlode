const recipeData = {"title":"Creamy Healthy Broccoli Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Creamy Healthy Broccoli Soup`,`Main`,`Surprise yourself with how creamy a creamy broccoli soup can be (made without cream!). Super healthy with only 165 calories per serving, this makes a wonderful light meal or lunch that takes only 15 minutes to make. Croutons are not optional!`);

i = new info('Prep Time', '5 min');

	 i = new info('Cook Time', '10 min');

	 i = new serving('Yield', 4, 'Serves');

	 i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(2, ' large heads broccoli');
	i.add(2, ' potatoes<note-ref>, peeled and roughly chopped into 1.5cm cubes');
	i.add(2, ' white / brown onions<note-ref>, roughly diced');
	i.add(4, ' cloves garlic');
	i.add(1000, 'ml vegetable stock / broth');
	i.add(500, 'ml milk');
	i.add(250, 'ml water');
	i.add('Salt and pepper');

m = new method('');
	m.add('Break broccoli into florets into pieces about half the size of a golf ball. Roughly cut most of the stem, other than the main stem, into thumb size pieces. Discard the main stem, or keep for another use.');
	m.add('Place all ingredients except milk, salt and pepper in pot, put on lid, bring to boil then turn down heat to medium and let it rapidly simmer for 8 to 10 minutes.');
	m.add('Remove lid, add milk, bring back to boil, then remove from heat and whizz with hand held blender.');
	m.add('You can thicken the soup by cooking it for longer on the stove on a medium low heat.');
	m.add('Season to taste with salt and pepper, serve with croutons if desired.');

m = new method('Croutons:');
	m.add('Cut stale bread into cubes, lightly spray with olive oil, spread on baking stray and bake for 3 to 5 minutes. Sprinkle with salt then top on soup.');

n = new nutrition();
	n.serve = '452g';
	n.energy = '166cal';
	n.protein.v = '10.7g';
	n.fat.v = '3g';
	n.sfat.v = '1.3g';
	n.chol.v = '7mg';
	n.carbs.v = '25.7g';
	n.sugar.v = '8.1g';
	n.fibre.v = '5.1g';
	n.Fe.rdi = '9%';
	n.Na.v = '589mg';
	n.K.v = '848mg';
	n.Ca.rdi = '17%';
	n.vitA.rdi = '15%';
	n.vitC.rdi = '202%';
n.show();
	


