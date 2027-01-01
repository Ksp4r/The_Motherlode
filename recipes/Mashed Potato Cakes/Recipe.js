const recipeData = {"title":"Mashed Potato Cakes","version":"2.3.1","type":"Side","meal":["Side"],"style":[],"diet":["Nut Free"],"hero":["Potato"],"keyword":["Simple"]}

//Version 2.3.1






h = new header(`Mashed Potato Cakes`,`Side`);
	h.add('This easy baked mashed potato cakes recipe is ideal to accompany holiday dishes like grilled meat, fish and poultry.');
	
i = new info('Prep Time','20 min');

i = new info('Cook Time','25 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','eatwell 101');

i = new ingredient();
	i.add(800, 'g potato','peeled and rinsed');
	i.add(2, ' eggs');
	i.add(2, ' tbsp onion','finely chopped');
	i.add('Salt and pepper');
	i.add(1, ' cup pancetta','or ham / bacon, diced');
	i.add(2, ' tbsp butter');
	i.add(1, ' tbsp milk');
	i.add(2, ' tbsp chives','chopped');
	i.add(4, ' tbsp breadcrumbs','or panko');
	i.add('Grated parmesan','to garnish');

m = new method();
	m.add('Cook the potatoes in plenty of salted water until cooked through. Gently fry the onion until translucent and set aside.');
	m.add('In a large bowl, combine the potatoes, eggs, pancetta, onions, butter and chives. Season with salt and pepper to taste. <note-ref>Adjust the texture with milk if necessary.</note-ref>');
	m.add('Preheat the oven to 190&deg;C and line a tray with baking paper.');
	m.add('Using a ring mold, sprinkle a layer of breadcrumbs onto the tray, then scoop the potato mixture to form the cakes. <note-ref>About 3.8cm thick.</note-ref> Press down slightly with the back of a spatula and finish with another thin layer of breadcrumbs. Remove the mold and repeat.');
	m.add('Bake for 10 minutes until golden and serve warm, with a sprinkle of grated parmesan.');

n = new notes();
	n.add('User Comments:');
		n.sub('I made these in buttered muffin tins came out great! Also replaced meat with small dice of Cheddar since we have vegetarians in the family, very tasty.');
			n.sublist.setAttribute('class','quote');
		
n = new nutrition();
	n.energy.cals = 240.73;
	n.fat.g = 8.26;
	n.protein.g = 6.96;
	n.carbs.g = 35.93;
	n.sfat.g = 4.52;
	n.sugar.g = 2.44;
	n.chol.mg = 87.18;
	n.Na.mg = 80.61;
	n.K.mg = 908.12;
	n.fibre.g = 4.5;
n.show();


