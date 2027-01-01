const recipeData = {"title":"Mushroom Bruschetta with Balsamic & Thyme","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Mushroom Bruschetta with Balsamic & Thyme`,`Main`);
	h.add('This is one of those quick fix bites that is great for breakfast, lunch or dinner');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '5 min');

i = new serving('Yield', 2, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(400, 'g mushrooms<note-ref>, Note 1');
	i.add(3, ' tbsp olive oil');
	i.add(2, ' tbsp balsamic vinegar');
	i.add(1, ' tsp sugar');
	i.add(1, ' tbsp thyme leaves');
	i.add(0.5, ' clove garlic<note-ref>, unpeeled');
	i.add(4, ' slices bread');
	i.add('Extra olive oil<note-ref>, for drizzling');
	i.add('Salt and pepper');

m = new method('');
	m.add('Heat oil in large fry pan/skillet over high heat.');
	m.add('Slice the mushrooms into 0.5cm slices.');
	m.add('Toss into pan and sauté quickly, about a minute or two.');
	m.add('Add the balsamic and sprinkle sugar over, then stir for another 30 seconds or so to let the balsamic and sugar caramelise.');
	m.add('Add thyme and season with salt and pepper.');
	m.add('Toast the bread and rub each piece lightly with garlic.');
	m.add('Pile on the mushroom and serve immediately, drizzled with extra olive oil (if you want).');

n = new notes();
	n.add('Recipe calls for button mushrooms, but can be substituted for any other kind.');


