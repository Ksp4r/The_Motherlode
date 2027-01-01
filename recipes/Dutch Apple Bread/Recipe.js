const recipeData = {"title":"Dutch Apple Bread","version":"2.4.0","type":"Dessert","meal":["Dessert","Loaf"],"style":["Dutch"],"diet":["Vegetarian"],"hero":["Apple","Vanilla"],"keyword":[]}

//Version 2.4.0






h = new header(`Dutch Apple Bread`,`Dessert`);
	h.add('Dutch Apple Bread is made from scratch with butter, sugar and fresh apples. This quick bread recipe has amazing flavors and is topped with a cinnamon streusel and drizzled with warm vanilla glaze.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '1 hr');

i = new info('Glaze Time:');
i.add(5 min');

i = new serving('Yield', 10, 'Serves');

i = new info('Derivative','Butter with a side of Bread');

i = new ingredient('Bread Batter:');
	i.add(0.5, ' cup butter');
i.add(1 stick, softened');
	i.add(1, ' cup sugar');
	i.add(2, ' large eggs');
	i.add(0.5, ' cup milk');
	i.add(1, ' tsp vanilla extract');
	i.add(2, ' cups plain flour');
	i.add(0.5, ' tsp salt');
	i.add(1, ' tsp baking powder');
	i.add(1.5, ' cups green apple','diced and peeled');
	i.add(0.5, ' cup walnuts / pecans','chopped');

i = new ingredient('Dutch Crumb Topping:');
	i.add(5, ' tbsp cold butter');
	i.add(1/3, ' cup flour');
	i.add(2, ' tbsp sugar');
	i.add(2, ' tbsp brown sugar');
	i.add(2, ' tsp cinnamon');
	i.add(1, ' tbsp butter','melted');
	i.add(0.5, ' cup icing sugar');
	i.add(1, ' tbsp milk');
	i.add(0.25, ' tsp vanilla extract');

m = new method('');
	m.add('Preheat oven to 175&deg;C. Line a bread pan with baking paper or spray with non-stick spray.');
	m.add('In a large mixing bowl, cream the butter and sugar together. Add in eggs, milk, and vanilla extract and stir well to incorporate.');
	m.add('Mix in the flour, salt, and baking powder.  Fold in apples and nuts.');
	m.add('Transfer the mixture to the prepared baking pan.');

m = new method('To make the Dutch topping:');
	m.add('Combine the cold butter, brown and white sugars, flour, and cinnamon. Mix with a fork or pastry blender until crumbly. Then, sprinkle the topping mixture over the batter in the pan.');
	m.add('Bake for 55-60 minutes, until toothpick inserted in bread comes out clean. <note-ref>Internal temperature of bread will be 95&deg;C when fully cooked.</note-ref> Let cool before adding the glaze.');
	m.add('Whisk together the melted butter, powder sugar and milk until smooth. Remove the bread from the pan and drizzle the glaze over the top. Slice and serve. Enjoy!');

n = new nutrition();
	n.energy.cals = 439;
	n.protein.g = 6;
	n.fat.g = 21;
	n.sfat.g = 11;
	n.chol.mg = 77;
	n.carbs.g = 58;
	n.sugar.g = 34;
	n.fibre.g = 2;
	n.Fe.mg = 2;
	n.Na.mg = 278;
	n.Ca.mg = 60;
	n.vitA.IU = 576;
	n.vitC.mg = 1;
n.show();



