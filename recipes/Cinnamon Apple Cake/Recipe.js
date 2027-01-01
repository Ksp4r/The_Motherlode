const recipeData = {"title":"Cinnamon Apple Cake","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Cinnamon Apple Cake`,`Dessert`,`Evidently a basic cake with a cinnamon apple top. idk, Sounds good.`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '45 min');

i = new serving('Yield', 1, 'Cake');

i = new info('Derivative','somewhere I’m sure');

i = new ingredient('');
	i.add(3/4, ' cup butter');
	i.add(1.5, ' cup sugar');
	i.add(2.5, ' cup plain flour');
	i.add(2, ' cup apples<note-ref>cleaned, thickly sliced, Note 1');
	i.add(4, ' eggs');
	i.add(2, ' tsp baking powder');
	i.add(1, ' tbsp cinnamon');
	i.add(2, ' tbsp sugar<note-ref>Extra');

m = new method('');
	m.add('Preaheat oven to 180&deg;C. Separate the eggs and beat the whites.');
	m.add('Beat the butter with sugar until light, then mix in the egg yolks one at a time.');
	m.add('Sift the flour with the baking powder, and add to the mixture, alternating with the egg whites, a little at a time. ');
	m.add('Grease a pan and dust with sugar and flour. Sprinkle the apples with cinnamon and extra sugar, then lay them on the bottom of the pan.');
	m.add('Add the cake mix to the pan and bake for 45 minutes.');
	m.add('Allow to cool completely before turning out. serve and enjoy.');

n = new notes();
	n.add('To keep the sliced apples from going brown, soak them in some water with lemon. Then drain and dry before placing in the pan.');
	


