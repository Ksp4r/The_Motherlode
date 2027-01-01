const recipeData = {"title":"Apple Pie","version":"2.3.1","type":"Dessert","meal":["Dessert","Pie"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Apple"],"keyword":[]}

//Version 2.3.1






h = new header(`Apple Pie`,`Dessert`);
	h.add('Flaky pie crust filled with delicious apples. This classic Apple Pie recipe is a family favorite!');
	
i = new info('Prep Time','20 min');

i = new info('Cook Time', '55 min');

i = new serving('Yield', 8, 'Slices');

i = new info('Derivative','Shugary Sweets');
	
i = new ingredient('');
	i.add(2, ' pie crusts ','' + lnk('Homemade Pie Crust','Homemade') + ' or store bought');
	i.add(5, ' medium apples','cored and thinly sliced');
	i.add(0.25, ' cup sugar');
	i.add(0.25, ' cup light brown sugar','packed');
	i.add(3, ' tbsp plain flour');
	i.add(1, ' tbsp lemon juice');
	i.add(2, ' tsp ground cinnamon');
	i.add(0.125, ' tsp nutmeg');
	i.add(28, 'g unsatled butter','cut into small pieces');
	i.add(1, ' tbsp coarse sugar','optional, for topping');
	
i = new ingredient('For Egg Wash:');
	i.add(1, ' large egg');
	i.add(1, ' tbsp water');
	
m = new method('');
	m.add('Preheat oven to 230&deg;C. ');
	m.add('Place sliced apples into a large bowl. Add sugars, flour, lemon juice, cinnamon, and nutmeg. Toss well to combine. Set aside for a few minutes.');
	m.add('Make the egg wash in a small bowl by whisking the egg with water and set aside.');
	m.add('Roll out pie crust dough and place in a pie plate, trim edges if desired. Carefully pour the apple mixture into the uncooked pie shell.');
	m.add('Place dabs of butter around the top of the apples. Place the second pie crust over the top and trim edges, crimping first to seal them together.');
	m.add('Brush the top of the pie crust with the egg wash and sprinkle with coarse sugar.');
	m.add('Place pie on a baking sheet and bake for 15 minutes. Then reduce heat to 175&deg;C and continue to bake for 35-40 minutes more. Allow pie to cool before slicing.  <note-ref>This will ensure the filling doesn’t ooze.</note-ref>');
	
n = new notes();
	n.add('To prevent over baking or burning of crust, wrap edge of crust in foil for second part of baking, or use pie crust shields.');
	n.add('I use a standard size pie plate (not deep dish) for this recipe.');
	n.add('The best apples for apple pie are firm and tart, like Granny Smith.');
	n.add('I don’t peel my apples, it’s an extra step I don’t find necessary. You can certainly peel if you prefer.');
	
n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 350;
	n.protein.g = 4;
	n.fat.g = 15;
	n.sfat.g = 6;
	n.chol.mg = 31;
	n.carbs.g = 53;
	n.sugar.g = 26;
	n.fibre.g = 4;
	n.Na.mg = 193;
n.show();
	


