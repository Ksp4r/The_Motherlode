const recipeData = {"title":"Lemon Blueberry Danish","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Lemon Blueberry Danish`,`Dessert`);
	h.add('Topped with a lemon-flavored cream cheese mixture and fresh blueberries, Lemon Blueberry Danish is an easy to make breakfast sweet treat.');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '18 min');

i = new serving('Yield', 12, 'Pieces');

i = new info('Derivative','Amanda Rettke');

i = new ingredient('');
	i.add(2, ' sheets frozen puff pastry','thawed');
	i.add(170, 'g  cream cheese','softened to room temperature');
	i.add(2, ' tbsp sugar');
	i.add(2, ' tsp lemon juice');
	i.add(1, ' tsp vanilla extract');
	i.add(1, ' cup fresh blueberries');
	i.add(1, ' cup blueberry jam');
	i.add(1, ' large egg');

m = new method('');
	m.add('Preheat the oven to 205&deg;C. Line 2 large baking sheets with baking paper and set aside.');
	m.add('Lay the puff pastry sheets on a lightly floured surface, and cut each sheet into 6 equal-sized rectangles.');
	m.add('Arrange the puff pastries evenly onto the lined baking sheets, leaving about 2.5cm between each pastry.');
	m.add('Use a fork to poke holes around the middle where you will be putting the filling Do not poke holes near the outside, creating a border. This allows the outside border to rise and puff up while the center stays low and holds the filling.');
	m.add('In a small bowl, combine the cream cheese, sugar, lemon juice, and vanilla extract.');
	m.add('Spread about 1 tablespoon of cream cheese mixture onto the center of each puff pastry.');
	m.add('In a small bowl, mix together blueberry jam and the fresh blueberries.');
	m.add('Top the cream cheese mixture with the blueberry mixture.');
	m.add('In a small bowl, whisk egg. Brush onto outside edges of pastry.');
	m.add('Bake for 15- 18 minutes, or until golden.');
	m.add('Remove from oven. Set aside to cool slightly.');

n = new notes();
	n.add('Danish is best stored at room temperature. However, because there is cream cheese in this particular recipe, you will want to refrigerate it. It will last 3-5 days in the refrigerator, however, the puff pastry will lose its crispy, flakey layers.');

n = new nutrition();
	n.serve = '1 Danish';
	n.energy.cals = 149;
n.show();


