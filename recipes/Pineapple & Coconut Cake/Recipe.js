const recipeData = {"title":"Pineapple & Coconut Cake","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":[],"keyword":["Simple"]}

//Version 2.3.1






h = new header(`Pineapple & Coconut Cake`,`Dessert`);
	h.add('A silky and soft cake with a lovely coconut texture.');

i = new info('Prep Time','20 min');

i = new info('Cook Time','40 min');

i = new info('Cool Time', '10 min');

i = new serving('Yield', 12, 'Slices');

i = new info('Derivative','VJ Cooks');

i = new ingredient();
	i.add(150, 'g butter','melted');
	i.add(1, ' cup sugar');
	i.add(2, ' eggs');
	i.add(250, 'g crushed pineapple');
	i.add(0.5, ' cup desiccated coconut');
	i.add(1.5, ' cups plain flour');
	i.add(1.5, ' tsp baking powder');

i = new ingredient('Icing:');
	i.add(200, 'g cream cheese','softened');
	i.add(1.5, ' cups icing sugar');
	i.add(2, ' tbsp crushed pineapple');

m = new method();
	m.add('Preheat the oven to 170&deg;C, fan-forced. In a large bowl, whisk together butter and sugar then stir in the eggs. Add pineapple and coconut and mix again.');
	m.add('Sift in flour and baking powder then fold all ingredients together until combined.');
	m.add('Pour into a lined cake tin and bake for 40 minutes or until cooked through. Transfer to a wire rack and let cool before icing.');
	m.add('Using a mixer or electric beater, whisk cream cheese for 2 minutes. Add the icing sugar and pineapple and whisk again to mix it all together until thick and creamy.');
	m.add('Spread over the cooled cake and serve. ');

n = new notes();
	n.add('Lime zest would be a lovely addition to the icing.');
	n.add('If you can’t get cream cheese, a standard lemon or lime icing would be delicious.');
	n.add('If you only have pineapple pieces or slices you could blend them first.');
	n.add('To make this gluten free, simply substitute the flour for gluten free flour.');

n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 365;
	n.fat.g = 18;
	n.sfat.g = 11;
	n.chol.mg = 75;
	n.Na.mg = 217;
	n.carbs.g = 49;
	n.fibre.g = 1;
	n.sugar.g = 35;
	n.protein.g = 4;
n.show();


