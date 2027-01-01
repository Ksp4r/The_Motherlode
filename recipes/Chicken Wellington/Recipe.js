const recipeData = {"title":"Chicken Wellington","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chicken Wellington`,`Main`,``);

i = new info('Prep Time', '20 min');

i = new info('Cook Time', '30 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Alive and Cooking');

i = new ingredient('');
	i.add(6, ' chicken breast');
	i.add(900, 'g button mushroom');
	i.add(3, ' onions<note-ref>finely chopped');
	i.add(3, ' cloves garlic');
	i.add(0.75, ' cup parsley<note-ref>chopped');
	i.add(6, ' sheets puff pastry');
	i.add(300, 'g cheese<note-ref>grated');
	i.add('olive oil');
	i.add(150, 'g butter');
	i.add(3, ' eggs<note-ref>for egg wash');

m = new method('');
	m.add('Preheat the oven to 195&deg;C. Heat oil in a fry pan and seal the chicken breast on both sides. Remove from the pan and set aside.');
	m.add('Heat more oil in the pan, add the butter and fry the mushrooms until they just start to brown. Add the onion and garlic and fry until softened. Remove from the pan, set aside and allow to cool.');
	m.add('Stir the cheese through the mushroom mixture. On each pastry sheet, place 2 tbsp of mushroom mixture, add 1 chicken breast, then another 2 tbsp of mixture.');
	m.add('Fold over the edges of the pastries and seal with an egg wash. Baste the tops with egg wash and bake for 15-20 minutes. Serve immediately.');
	


