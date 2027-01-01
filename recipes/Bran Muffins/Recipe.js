const recipeData = {"title":"Bran Muffins","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Bran"],"keyword":["Fast","Simple"]}

//Version 3.0.0






new header(`Bran Muffins`,`Dessert`,`Bran Muffins are moist muffins that can be made with bran cereal or wheat bran and are a wonderful source of fiber to keep you feeling full all morning!`);

new info('Prep Time', '15 min');

new info('Cook Time', '20 min');

new serving('Yield', 12, ' muffins');

new info('Derivative', 'Amanda Rettke');

i = new ingredient('');
	i.add(1.5, ' cups Kellog’s All-Bran cereal<note-ref>, or wheat bran</note-ref>');
	i.add(1, ' cup whole milk');
	i.add(1, ' large egg<note-ref>, room temperature</note-ref>');
	i.add(0.25, ' cup vegetable oil');
	i.add(0.25, ' cup molasses');
	i.add(1.25, ' cups all-purpose flour');
	i.add(0.5, ' cup brown sugar');
	i.add(0.25, ' tsp cooking salt');
	i.add(1, ' tbsp baking powder');


m = new method('');
	m.add('Preheat oven to 200&deg;C and prepare a muffin tin by lining with muffin liners or spraying with nonstick cooking spray.');
	m.add('In a large bowl, combine bran cereal and milk. Let stand for 3-5 minutes, or until cereal is softened.');
	m.add('Add the egg, oil, and molasses. Mix well and set aside.');
	m.add('In a large bowl whisk together flour, brown sugar, salt, and baking powder.');
	m.add('Pour the flour mixture into the wet mixture and mix until just combined.<note-ref>Lumps are okay.</note-ref>');
	m.add('Pour the batter evenly into the muffin tin.');
	m.add('Bake 15-20 minutes, or until the muffins spring back when touched. Serve warm.');




