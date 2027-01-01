const recipeData = {"title":"Mini Chicken Meatloaves with Plumb sauce","version":"2.3.1","type":"Side","meal":["Side","Snack"],"style":[],"diet":[],"hero":["Chicken Mince"],"keyword":[]}

//Version 2.3.1






h = new header(`Mini Chicken Meatloaves with Plumb Sauce`,`Side`);
	h.add('These mini chicken meatloaves are perfect for the after-school munchies. You can also slice the meatloaf and serve it cold in sandwiches.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','20 min');

i = new serving('Yield', 8, 'Loaves');

i = new info('Derivative','Taste.com.au');

i = new ingredient();
	i.add('Olive oil Spray');
	i.add(650, 'g chicken mince');
	i.add(70, 'g fresh white breadcrumbs');
	i.add(1, ' small carrot','peeled and shredded');
	i.add(4, ' shallots','trimmed, thinly sliced');
	i.add(2, ' tsp ginger','grated');
	i.add(1, ' tsp Chinese five spice');
	i.add(60, 'ml plumb sauce','extra to serve');
	i.add('Mixed salad leaves','to serve');

m = new method();
	m.add('Preheat oven to 180&deg;C. Spray 8 x 185ml mini loaf pans with oil.');
	m.add('Place the chicken, breadcrumbs, carrot, shallots, ginger, five spice and 2 tbsp of the plumb sauce in a large bowl. Season with salt and pepper and stir until well combined.');
	m.add('Divide the mixture among the prepared pans and smooth the surface. Brush the tops with the remaining plumb sauce and bake for 20 minutes until the juices run clear when a skewer is inserted into the centers. Set aside in the pans for 5 minutes to cool slightly. Carefully remove the loaves from the pans.');
	m.add('Serve warm or cold with mixed salad leaves and extra plumb sauce.');

n = new notes();
	n.add('For something different, try slicing the cold meatloaves and adding them to sandwiches.');

n = new nutrition();
	n.serve = '1 loaf';
	n.energy.cals = 165;
	n.protein.g = 21;
	n.fat.g = 6;
	n.sfat.g = 6;
	n.carbs.g = 10;
	n.fibre.g = 1;
n.show();


