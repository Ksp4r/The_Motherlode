const recipeData = {"title":"Cream of Chicken Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Cream of Chicken Soup`,`Main`,`A homemade version of Cream of Chicken Soup, light years away from the canned stuff! This version is light on the veggies and chicken to make it like what you get in cans, but feel free to load it up with more. Consider adding noodles or rice too!`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(1, ' tbsp olive oil');
	i.add(50, 'g unsalted butter');
	i.add(75, 'g flour');
	i.add(1, ' clove garlic<note-ref>, minced');
	i.add(0.5, ' small brown onion<note-ref>, finely chopped');
	i.add(1, ' small carrot<note-ref>, diced');
	i.add(0.5, ' red capsicum<note-ref>, finely chopped');
	i.add(1, ' small celery stick<note-ref>, diced');
	i.add(500, 'ml chicken stock / broth<note-ref>, low sodium');
	i.add(750, 'ml milk');
	i.add(0.5, ' tsp salt');
	i.add(0.25, ' tsp garlic powder ');
	i.add(0.25, ' tsp onion powder');
	i.add(0.25, ' tsp dried thyme');
	i.add(0.25, ' tsp black pepper');
	i.add(0.75, ' cup frozen peas');
	i.add(1, ' cup cooked chicken<note-ref>, diced or shredded');

i = new ingredient('Croutons:');
	i.add(2, ' slices white bread<note-ref>, cut into cubes');
	i.add('Olive oil spray');
	i.add('Salt');

m = new method('');
	m.add('Heat oil in a large pot over medium high heat. Add onion and garlic and cook for 2 minutes until partly translucent but not browned.');
	m.add('Add carrots, celery and capsicum, cook for 1 minute to soften.');
	m.add('Add butter and melt. Then add flour and mix until incorporated, and stir constantly for 1 minute.');
	m.add('Add broth, mix until flour is incorporated, then add milk. Mix to combine, then add salt, Spices, chicken and peas.');
	m.add('Bring to simmer, mixing occasionally to stop bottom of sticking. As it heats, it will thicken - about 4 to 5 minutes. Don’t let it bubble.');
	m.add('Once thickened to your taste, adjust salt and pepper. Ladle into bowls and serve garnished with croutons and fresh thyme if desired.');
	m.add('Croutons: Spray croutons generously with oil, sprinkle with salt, then bake for 5 minutes at 180&deg;C or until golden and crunchy.');

n = new notes();
	n.label('Fill it Out:');
	n.add('This is terrific filled out with noodles / rice (pre cooked then added into the soup) and more veggies.');
m = new method('Storage:');
	n.add('leftovers will keep for 4 days in the fridge, or freezer for 3 months (thaw then reheat). Use a touch of water if needed to loosen the soup.');

n = new nutrition();
	n.serve = '323g';
	n.energy = '395cal';
	n.protein.v = '19g';
	n.fat.v = '22g';
	n.sfat.v = '10g';
	n.chol.v = '74mg';
	n.carbs.v = '31g';
	n.sugar.v = '2.4g';
	n.fibre.v = '2.5g';
	n.Fe.rdi = '12%';
	n.Na.v = '455mg';
	n.K.v = '521mg';
	n.Ca.rdi = '7.8%';
	n.vitA.rdi = '71%';
	n.vitC.rdi = '11%';
n.show();
	


