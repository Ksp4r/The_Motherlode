const recipeData = {"title":"Broccoli Cakes","version":"3.0.0","type":"Side","meal":["Side"],"style":[],"diet":["Vegetarian","Keto","Gluten Free","Nut Free"],"hero":["Broccoli"],"keyword":["Fast","Simple"]}

//Version 3.0.0






h = new header(`Broccoli Cakes`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '37 min');

i = new serving('Yield', 12, 'Cakes');

i = new info('Derivative','Youtube');

{let i = new ingredient('Base:');
	i.add(1, ' head of broccoli', 'in florets');
	i.add(1, ' tbsp apple cider vinegar');
	i.add(4, ' eggs');
i = new ingredient('Filling:');
	i.add(0.5, ' onion', 'diced');
	i.add(0.5, ' carrot', 'diced');
	i.add(1, ' capsicum', 'diced');
	i.add('Italian herbs');
	i.add(60, 'g feta cheese', 'crumbled');
	i.add(60, 'g parmesan cheese', 'finely grated');
i = new ingredient('Seasoning:');
	i.add('Olive oil');
	i.add('salt');
	i.add('pepper');
i = new ingredient('Sauce:');
	i.add(2, ' tbsp greek yoghurt');
	i.add(2, ' tbsp  sour cream');
	i.add(3, ' tsp mayonnaise');
	i.add(2, ' tbsp ketchup');
	i.add('Parsley');
	i.add('Spring onion', 'chopped');

}

m = new method();
	m.add('Preheat the oven to 180&deg;C. Hard boil 2 of the eggs.');

m = new method('Base:');
	m.add('Add the apple cider vinegar to a bowl of water and soak the broccoli for 10 minutes');
	m.add('Coarsely grate the broccoli flourets into a dish, add the 2 remaining eggs, season with salt and pepper and mix well.');
	m.add('Drizzle a small amount of oil into a muffin tray, using a brush for an even coat. Place a spoon full og the broccoli mixture int each muffin cup, pressing them to the sides and leaving a well in the middle. Bake for 15 minutes.');

m = new method('Filling:');
	m.add('Add the onion, capsicum and carrot to a pan, drizzle with olive oil, season with salt and pepper, place a lid on the pan and roast for 5-7 minutes until golden brown.');
	m.add('Finely chop the boiled eggs and add them to a large bowl. Add the capsicum mixture, italian herbs and crumbled feta and mix well.');
	m.add('Remove the broccoli cups from the oven, spoon in the filling and top with the parmesan cheese. Return to the oven to bake for a further 15 minutes.');

m = new method('Sauce:');
	m.add('Spoon the yoghurt and sour cream into a bowl and add the ketchup, parsley and spring onion and mix until combined.');
	m.add('Remove the broccoli cakes from the oven and serve with a side of sauce.');

n = new nutrition();


