const recipeData = {"title":"Peanut Butter Cookie Dough Bars","version":"2.3.1","type":"Dessert","meal":["Dessert","Snack"],"style":[],"diet":["Vegetarian"],"hero":["Peanut Butter"],"keyword":["Set & Forget"]}

//Version 2.3.1






h = new header(`Peanut Butter Cookie Dough Bars`,`Dessert`);
	h.add('No need to bake your cookie dough anymore. Make some Peanut Butter Cookie Dough Bars with a PB Chocolate frosting and call it done. This egg free cookie dough recipe is 100% safe and 100% delicious.');

i = new info('Prep Time', '10 min');

i = new info('Chill Time','3 hrs');

i = new serving('Yield',64, 'Pieces');

i = new info('Derivative','Shugary Sweets');

i = new ingredient('Cookie Dough:');
	i.add(113, 'g unsalted butter','softened');
	i.add(0.75, ' cup light brown sugar','packed');
	i.add(1, ' tsp vanilla extract');
	i.add(0.25, ' cup creamy peanut butter');
	i.add(2, ' cups plain flour');
	i.add(1, ' can sweetened condensed milk');
	i.add(2, ' cups mini chocolate chips');

i = new ingredient('Peanut Butter Frosting:');
	i.add(0.75, ' cup creamy peanut butter');
	i.add(0.75, ' cup semi-sweet chocolate chips');

m = new method();
	m.add('In a large mixing bowl, beat softened butter with brown sugar until fully combined.');
	m.add('Add vanilla and peanut butter and beat until fluffy. Add flour and sweetened condensed milk and beat until everything is blended well.');
	m.add('Fold in the mini chocolate chips. Press the mixture into a 20cm square baking dish.');
	m.add('In a microwave safe, medium sized bowl, add peanut butter and chocolate chips for the frosting. Melt for one minute. Stir and spread over the cookie dough.');
	m.add('Refrigerate for 3 hours or overnight. Cut into bite sized pieces and serve. ');

n = new notes();
	n.add('Store your Peanut Butter Cookie Dough Bars in a covered container either at room temperature or in the fridge. They’ll stay good for about a week.');
	n.add('Make sure to spread the chocolate topping in an even layer over the cookie dough. Use a flat spatula or the back of a spoon to make sure all the parts of the dough are covered.');
	n.add('If you want a straight up peanut butter cookie taste, feel free to leave the chocolate chips out of the dough or replace them with peanut butter morsels.');
	n.add('Be sure to ' + lnk('Heat Treated Flour','heat treat your flour') + ' before using!');

n = new nutrition();
	n.energy.cals = 97;
	n.carbs.g = 11;
	n.protein.g = 2;
	n.fat.g = 6;
	n.sfat.g = 3;
	n.chol.mg = 4;
	n.Na.mg = 22;
	n.fibre.g = 1;
	n.sugar.g = 7;
n.show();


