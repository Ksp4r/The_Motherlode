const recipeData = {"title":"Garlic White Bean Mash in a Flash","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Garlic White Bean Mash in a Flash`,`Side`,`Sometimes you’ve just gotta have mash but you simply don’t have the energy (or time) to peel, cut, boil and mash potatoes. On such occasions, this Garlic White Bean Mash In A Flash is simply fabulous to satisfy your craving - suitably named because it requires such little effort to make.`);

i = new info('Prep Time', '1 min');

i = new info('Cook Time', '3 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(2, ' tbsp extra virgin olive oil');
	i.add(2, ' cloves garlic<note-ref>, minced</note-ref>');
	i.add(2, ' x 420g cans cannellini beans<note-ref>, drained</note-ref>');
	i.add(2/3, ' cup vegetable stock');
	i.add(1, ' lemon','zested, optional');
	i.add('Salt and pepper','to taste');

m = new method('');
	m.add('Heat oil in pan over medium high heat, add garlic and sauté until fragrant. ');
	m.add('Add beans, stock and lemon zest and Simmer for 2 minutes. ');
	m.add('Use a fork or potato masher to mash. Season to taste with salt and pepper.');

n = new nutrition();
	n.serve = '262g';
	n.energy = '269cal';
	n.protein.v = '15.8g';
	n.fat.v = '7.2g';	
	n.sfat.v = '1.1g';
	n.carbs.v = '32.5g';
	n.fibre.v = '10.7g';
	n.Fe.rdi = '1%';
	n.Na.v = '127mg';
	n.K.v = '40mg';
	n.vitC.rdi = '1%';
n.show();
	


