const recipeData = {"title":"Baked Beignets","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Vanilla"],"keyword":[]}

//Version 3.0.0






h = new header(`Baked Beignets`,`Dessert`);
	h.add('Learn how to make my Homemade Beignets, traditionally deep fried, but I’ll show you how to make this easy dough and bake them to perfection!');

new info('Prep Time','20 min');

new info('Cook Time', '15 min');

new serving('Yield',8,  'Beignets');

new info('Derivative','Gemma Stafford');

{let i = new ingredient('');
	i.add(0.75, ' cup water','lukewarm');
	i.add(100, 'g granulated sugar');
	i.add(1, ' heaped tsp active dry yeast');
	i.add(1, ' egg','slightly beaten');
	i.add(1, ' tsp salt');
	i.add(2, ' tsp vanilla extract');
	i.add(0.5, ' cup milk');
	i.add(525, 'g bread flour');
	i.add(30, 'g butter','melted');
	i.add('Milk','for wash');

i = new ingredient('For Dusting:');
	i.add('Caster sugar');
	i.add(30, 'g butter','melted');

}

m = new method('');
	m.add('Mix water, sugar, and yeast in a large bowl and let sit 5-10 minutes.');
	m.add('In a medium bowl, whisk the eggs, salt, vanilla extract and milk together. Add to yeast mixture and mix. Stir in the melted butter, followed by the bread flour.');
	m.add('Using a spatula or your hand bring the dough together into a ball (I like to use my hand so you can feel whats going on). You will notice that this dough will be a little sticky, that’s ok.');
	m.add('Coat a large bowl with oil, place dough in bowl and cover with plastic wrap. Let rise at least 2 hours or place in refrigerator overnight.');
	m.add('Preheat the oven to 180&deg;C. Roll dough to 6mm thickness and cut into 3.5cm squares.<note-ref> This is easy to do with a pizza cutter.</note-ref>');
	m.add('Place the squares on a baking sheet lined with parchment paper 1 inch apart and let the dough proof for about 45 minutes.');
	m.add('Brush each square lightly with milk and bake for 12-15 minutes, or until golden brown.');
	m.add('While the beignets are still warm, brush them with butter and generously dust with icing sugar.');

n = new nutrition();
	n.fat.g = 7;
n.show();
	


