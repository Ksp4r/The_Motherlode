const recipeData = {"title":"Mediterranean Beef with Pasta","version":"2.4.0","type":"Main","meal":["Main","Pasta"],"style":[],"diet":[],"hero":["Beef"],"keyword":["Slow Cooker","Make Ahead"]}

//Version 2.4.0






h = new header(`Mediterranean Beef with Pasta`);
	h.add('Looking for a easy yet delicious dinner recipe? Try our simple Mediterranean Beef with Pasta recipe. With just 25 minutes of prep time, a slow cooker and your favorite pasta, you can easily make this beef and pasta recipe for your loved ones. Top with basil gremolata for a perfect finishing touch!');

i = new info('Prep Time','25 min');

i = new info('Cook Time','7 hrs');

i = new serving('Yield', 6, 'Serves');

i = new ingredient();
	i.add(680, 'g  lean beef stew meat','cut 2.5cm');
	i.add(1, ' tbsp olive oil');
	i.add(3, ' meddium carrots','sliced 12mm');
	i.add(1, ' medium yellow capsicum','seeded and cut 2.5cm');
	i.add(1, ' medium onion','cut into thin wedges');
	i.add(2, ' cloves garlic','minced');
	i.add(1, ' tsp dried italian seasoning','crushed');
	i.add(0.25, ' tsp salt');
	i.add(0.25, ' tsp black pepper');
	i.add(410, 'g diced tomatoes','undrained');
	i.add(0.5, ' cup low-sodium beef broth');
	i.add(1.25, ' cup zuccini and/or yellow summer squash','halved lengthwise and cut 6mm');
	i.add(170, 'g  whole grain penne pasta');
i = new ingredient('Basil Gremolata');
	i.add(2, ' tbsp Parmesan cheese','finely shredded');
	i.add(2, ' tbsp fresh basil');
	i.add(2, ' cloves garlic','minced');

m = new method();
	m.add('In a large skillet, cook the meat, half at a time, in hot oil over a medium-high heat until brown. Drain off the fat and transfer to a 3 - 4L slow cooker.');
	m.add('Add the carrots, capsicum, onion, garlic, Italian Seasoning, salt and black pepper to the slow cooker and pour over the tomatoes and broth.');
	m.add('Cover and cook on low heat for 7 - 9 hours, or on high for 3&frac12; to 4&frac12; hours.');
	m.add('If not already, turn to high heat. Stir in zuccini and/or yellow squash. Cover and cook for 30 minutes more.');
	m.add('Meanwhile, cook the pasta according to the package directions and drain.');
	m.add('In a small bowl, stir together the Basil Gremolata ingredients. Serve sprinkled over the meat and pasta.');

n = new nutrition();
	n.energy.cals = 371;
	n.fat.g = 13;
	n.sfat.g = 5;
	n.chol.mg = 64;
	n.Na.mg = 403;
	n.carbs.g = 31;
	n.sugar.g = 6;
	n.protein.g = 32;
	n.vitC.mg = 0.7;
	n.Ca.mg = 80.8;
	n.Fe.mg = 3.8;
	n.K.mg = 889;
n.show();


