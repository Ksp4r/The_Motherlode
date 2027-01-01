const recipeData = {"title":"Banana Bread","version":"2.3.1","type":"Dessert","meal":["Dessert","Loaf"],"style":[],"diet":["Nut Free","Vegetarian"],"hero":["Banana","Vanilla"],"keyword":["Simple"]}

//Version 2.3.1






h = new header(`Banana Bread`,`Dessert`);
	h.add('This perfect banana bread is loaded with lots of bananas to give it the most banana flavor in each bite!');

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '1 hr 5 min');

i = new serving('Yield', 8, 'Serves');;

i = new info('Derivative','I Am Baker');

i = new ingredient('');
	i.add(80, 'g butter','melted');
	i.add(4, ' large ripe bananas');
i.add(1&frac12; cups, mashed');
	i.add(165, 'g granulated sugar');
	i.add(1, ' large egg','room temperature');
	i.add(1, ' tsp vanilla');
	i.add(186, 'g all-purpose flour');
	i.add(1, ' tsp baking soda');
	i.add(1, ' tsp baking powder');
	i.add(0.5, ' tsp cooking salt');

m = new method('');
	m.add('Preheat oven to 180&deg;C and coat a 20 x 10cm loaf pan in non-stick spray. ');
	m.add('Mix the banana, butter, sugar, egg, and vanilla in a large bowl. Add in flour, baking soda, baking powder and salt and mix until ingredients are just incorporated.<note-ref> Be careful not to overmix.</note-ref>');
	m.add('Pour the batter into the prepared loaf pan. Bake for 45 minutes.<note-ref>Cover with aluminium foil if browning too quickly.</note-ref>');
	m.add('Bake for an additional 15-20 minutes, or until a toothpick comes out with crumbs, but not wet batter.');

n = new nutrition();
	n.energy.cals = 288;
n.show();


