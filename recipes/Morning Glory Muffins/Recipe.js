const recipeData = {"title":"Morning Glory Muffins","version":"2.3.1","type":"Dessert","meal":["Dessert","Muffin","Snack"],"style":[],"diet":["Vegetarian","Vegan","Lactose Free"],"hero":["Walnut","Carrot","Apple","Coconut"],"keyword":["Fast","Simple"]}

//Version 2.3.1






h = new header(`Morning Glory Muffins`,`Dessert`);
	h.add('Simple, sweet, and supremely moist - these morning glory muffins are perfect for breakfast, a snack, or dessert.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','20 min');

i = new serving('Yield', 12, 'Muffins');

i = new info('Derivative','Ashley Manila');

i = new ingredient();
	i.add(1.5, ' cups whole wheat flour');
	i.add(0.5, ' cup plain flour');
	i.add(0.75, ' cup brown sugar','packed');
	i.add(1, ' tbsp baking powder');
	i.add(2, ' tsp bi-carb soda');
	i.add(2, ' tsp ground cinnamon');
	i.add(0.5, ' tsp ground ginger');
	i.add(0.5, ' tsp salt');
	i.add(0.75, ' cup unsweetened apple sauce');
	i.add(0.5, ' cup coconut oil','melted');
	i.add(1, ' apple','shredded');
	i.add(1, ' tbsp vanilla extract');
	i.add(2, ' cups carrot','grated, ~3 medium carrots');
	i.add(0.5, ' cup raisins');
	i.add(0.5, ' cup flaked coconut');
	i.add(0.5, ' cup walnuts','chopped');

m = new method();
	m.add('Preheat oven to 305&deg;C. Line a muffin tin with paper and set aside.');
	m.add('In a large bowl, add the flours, sugar, baking powder, bi-carb soda, cinnamon, ginger and salt and whisk well to combine.');
	m.add('Add in the apple sauce, oil, apple and vanilla and whisk until just combined.');
	m.add('Fold in the carrot, raisins, coconut and walnuts and stir until combined. Divide the batter evenly among the prepared muffin cups.');
	m.add('Bake for 10 minutes, then reduce heat to 175&deg;C and bake for a further 10 minutes, or until a toothpick inserted in the center comes out clean. Let cool in the pan for 5 minutes before transferring to a wire rack. Serve warm, room temperature ot chilled.');

n = new notes();
	n.add('To make these into mini muffins, decrease the bake time to about 10 minutes, or until the tops are golden and the centers fully cooked.');
	n.add('Unless you have a serious aversion to carrot/apple peels, there’s no need to take that extra step. These muffins are wonderfully rustic like that.');


