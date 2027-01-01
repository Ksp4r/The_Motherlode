const recipeData = {"title":"Special Burger Sauce","version":"2.3.1","type":"Condiment","meal":["Condiment","Sauce"],"style":[],"diet":["Nut Free","Vegetarian"],"hero":["Pickles","Mustard"],"keyword":["No Cooker","Fast","Simple"]}

//Version 2.3.1





base = 3/4;

h = new header(`Special Burger Sauce`,`Condiment`);
	h.add('A great homemade burger sauce is an easy win to elevate a big juicy hamburger from yum to holy crapola, this is so good!!! Dead easy and so much better than store bought. Slather on your favourite burger.');

i = new info('Prep Time', '5 min');

i = new serving('Yield', base, 'cup');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(3/4,' cup whole egg mayonnaise','note 1');
	i.add(1, ' tbsp American yellow mustard','note 2');
	i.add(2, ' tbsp sweet gherkins','finely chopped, note 3');
	i.add(2, ' tsp gherkin juice','note 4');
	i.add(1/2, ' tsp white wine vinegar','note 5');
	i.add(1/2, ' tsp paprika');
	i.add(1/4, ' tsp garlic powder');
	i.add(1/2, ' tsp onion powder');

m = new method('');
	m.add('Combine all ingredients in a small bowl or jug and stir until smooth.');
	m.add('Use for burgers. <note-ref>I generously slather on the base bun as well as the lid (or drizzle the stack).</note-ref>');

n = new notes();
	n.add('Whole egg mayonnaise has a smoother, more rounded flavour than non-whole-egg mayo. I like Hellmans and S&W. Ordinary mayo works fine too, kewpie is also great!');
	n.add('Not to be confused with hot English mustard which is the same colour but very, very spicy! Sub with any other smooth mustard.');
	n.add('Sweet gherkins are gherkins with a touch more sugar. Ordinary gherkins will work fine too.');
	n.add('Pickle juice is the juices from the pickle jar.');
	n.add('Apple cider vinegar is the best substitute, otherwise any other clear vinegar. If using ordinary distilled white vinegar reduce by a touch (it’s a bit sharper).');
	n.add('Should keep for the shelf life of the mayonnaise. ');

n = new nutrition();
	n.serve = '2&frac12; tbsp';
	n.energy.cals = 220;
	n.protein.g = 1;
	n.fat.g = 23;
	n.sfat.g = 4;
	n.chol.mg = 13;
	n.carbs.g = 4;
	n.sugar.g = 3;
	n.fibre.g = 1;
	n.Fe.mg = 1;
	n.Na.mg = 251;
	n.K.mg = 27;
	n.Ca.mg = 9;
	n.vitA.IU = 165;
	n.vitC.mg = 1;
n.show();



