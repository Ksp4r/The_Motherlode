const recipeData = {"title":"Galaktoboureko Rolls","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Galaktoboureko Rolls`,`Dessert`);
	h.add('Galaktoboureko is a Classic Greek pie that is made with a semolina custard and wrapped in flaky, buttery, crisp phyllo. These rolls are the individual version and might be better than the original dessert. They are baked to a golden perfection and then drenched in an aromatic syrup.');

i = new serving('Yield', 20, 'Rolls');

i = new info('Derivative','Dimitra’s Dishes');

i = new ingredient('');
	i.add(500, 'g phyllo pastry','#4');
	i.add(250, 'g unsalted butter','melted');
	i.add('Ground cinnamon','for garnish');

i = new ingredient('For the Syrup:');
	i.add(2, ' cups sugar');
	i.add(2, ' cups water');
	i.add(1, ' cup honey');
	i.add(1, ' orange','juiced');

i = new ingredient('For the Custard:');
	i.add(3, ' cups milk');
	i.add(0.5, ' cup sugar');
	i.add(0.25, ' cup semolina flour');
	i.add(1, ' tbsp cornflour');
	i.add(2, ' eggs');
	i.add(1, ' egg yolk');
	i.add(1, ' small lemon','zested');
	i.add(0.25, ' tsp salt');
	i.add(2, ' tsp vanilla extract');

m = new method('The Syrup:');
	m.add('Preheat oven to 175&deg;C. Combine the sugar, water, and orange juice in a small saucepan. Stir and bring to a boil. Cook until the sugar has dissolved. Stir in the honey. Remove from heat and allow to cool completely.');

m = new method('The Custard:');
	m.add('Pour the milk into a small pot and heat until scalding hot.');
	m.add('Combine the eggs, yolk, sugar, salt, semolina, and cornstarch in a mixing bowl. Whisk until thick and pale yellow. About 3 minutes. Add orange zest and mix to incorporate.');
	m.add('Pour 1 cup of the hot milk into the egg mixture and whisk well to incorporate. Add the mixture to the pot with the milk in it and cook over medium-low heat while constantly stirring with a whisk until it thickens to the consistency of pudding. <note-ref>It should not become too thick. As it cools it will thicken.</note-ref>');
	m.add('Stir in the vanilla extract. Line a baking tray with baking paper and set aside. Take one sheet of phyllo, drizzle some melted butter over top. Fold it in half lengthwise. Place a small scoop <note-ref>, about 1-1&frac12; tablespoons,</note-ref> of custard at the bottom of the pastry, keeping it centered. Fold over both sides of pastry over the cream. Drizzle with some more melted butter.');
	m.add('Roll the pastry all the way up keeping it a bit loose to allow room for the custard to cook during baking. Place on the prepared baking tray. Keep doing this until all of the phyllo and custard are finished. <note-ref>Some custard may remain. Enjoy it sprinkled with some cinnamon. It’s delicious!</note-ref>');
	m.add('Brush the tops with the remaining melted butter. Bake for 30-35 minutes or until golden.');
	m.add('Pour half of the syrup over the custard rolls. Let sit for about 1 hour to absorb the syrup. Dust with ground cinnamon and serve. <note-ref>The remaining syrup can be served alongside the custard rolls.</note-ref>');

n = new notes();
	n.phyllo();
	n.add('This recipe freezes so well! You can bake it straight out of the freezer until golden. Make the syrup 2-3 days ahead of time as well. Easy peasy! Go ahead and drizzle the butter before freezing so that way all you have to do when you’re ready to serve these is bake them and drizzle with the syrup.');
	n.add('Baked galaktoboureko tastes best served the same day. It keeps fresh in the refrigerator, stored in an airtight container up to 5 days. You can assemble the rolls and bake the amount that you will serve and freeze the rest (unbaked) for up to 1 month. ');
	


