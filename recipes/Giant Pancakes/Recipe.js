const recipeData = {"title":"Giant Pancakes","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Giant Pancakes`,`Dessert`,`This is how you make pancakes for 4 people in 10 minutes.`);

i = new info('Prep Time', '5 min');

	 i = new info('Cook Time', '10 min');

	 i = new serving('Yield', 4, 'Serves');

	 i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(2.5, ' cups plain flour<note-ref>, note 1</note-ref>');
	i.add(5, ' tsp baking powder');
	i.add(3, ' tbsp sugar');
	i.add(0.5, ' tsp vanilla extract');
	i.add(1, ' egg');
	i.add(2, ' cups + 2 tbsp milk');
	i.add(1, ' tsp butter');

i = new ingredient('To Serve:');
	i.add('Sliced strawberries');
	i.add('Golden Syrup');
	i.add('Icing sugar');

m = new method('');
	m.add('Combine flour, baking powder, sugar and salt in a bowl and mix briefly with a whisk to combine. Add vanilla, egg and milk. Whisk until lump free.');
	m.add('Heat butter in non stick pan <note-ref>(25cm diameter)</note-ref> over medium high heat. Use an egg flip to spread the butter all over the pan.');
	m.add('Use a paper towel to wipe the butter of the pan thoroughly. Pour half the batter in the pan and swirl around to evenly cover the base of the pan.');
	m.add('Cook until lots of bubbles appear on the surface. Lift up the edge and peer underneath - if it is golden, it is ready to flip. <note-ref>About 2 minutes.</note-ref>');
	m.add('Flip the pancake and cook the other side for 1&frac12;-2 minutes. <note-ref>The other side will not take as long to cook.</note-ref>');
	m.add('Remove from pan and repeat with remaining batter. You will not need to put butter in the pan again.');
	m.add('Top with slices of strawberries and a sprinkling of icing sugar with golden syrup on the side.');

n = new notes();
	n.add('Instead of flour and baking powder, you can just use 2&frac12; cups + 1 tbsp of self raising flour.');
	n.add('This method of wiping the butter off the pan ensures that your first pancake comes out evenly golden rather than splotchy. <note-ref>Tastes the same, just looks different.</note-ref> You must use a good quality non stick pan. If you don’t have one, then do not wipe the butter off the pan.');

n = new nutrition();
	n.serve = '228g <note-ref>(Pancake Only)</note-ref>';
	n.energy = '394cal';
	n.protein.v = '13.6g';
	n.fat.v = '3.1g';
	n.sfat.v = '1.2g';
	n.chol.v = '47mg';
	n.carbs.v = '77.8g';
	n.sugar.v = '15.8g';
	n.fibre.v = '2.2g';
	n.Fe.rdi = '24%';
	n.Na.v = '367mg';
	n.K.v = '914mg';
	n.Ca.rdi = '43%';
	n.vitA.rdi = '6%';
n.show();
	


