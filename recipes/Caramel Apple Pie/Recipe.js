const recipeData = {"title":"Caramel Apple Pie","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Caramel Apple Pie`,`Dessert`,`Laced with homemade caramel sauce, this new version of a classic favourite apple pie makes the perfect finish to any meal. This caramel apple pie is such a cinch to make with a good pan and a good piece of bought pastry.`);

i = new serving('Yield', 8, 'Serves');

i = new info('Derivative', 'Amelia Theodorakis');

i = new ingredient('');
	i.add(850, 'g green apples','peeled, cored and chopped');
	i.add(790, 'g sweetened condensed milk');
	i.add(1, ' tsp ground cinnamon');
	i.add(60, 'ml pouring cream');
	i.add(870, 'g shortcrust','halved, rolled to 3mm');
	i.add(35, 'g vanilla custard');
	i.add(1, ' egg<note-ref>, lightly beaten</note-ref>');
	i.add(1, ' tbsp brown sugar');


m = new method('Caramel Sauce:');
	m.add('If you don’t want to make your own caramel sauce, use a pre-made store-bought one. Place the tins in a saucepan, open side up, and fill the saucepan with cold water to about 1cm below the tops of the tins. Bring to the boil over high heat, then reduce the heat to medium-low and simmer for 3 hours. Keep topping up the water. ');
	m.add('Carefully remove the tins and leave to cool, then open the tins and scoop out the caramel.<note-ref> You may have a bit left over after making this recipe but that’s no bad thing!</note-ref>');
	m.add('Remove and discard the labels from the tins of condensed milk, then make two holes in the lid of each using a tin opener to allow steam to release.');

m = new method('Apple Pie:');
	m.add('Preheat the oven to 200&deg;C. Place the apples, caramel sauce and cinnamon in a large saucepan over medium-high heat, stirring often, for 10 minutes or until the apples are slightly softened. Remove from the heat and leave to cool completely. Stir through the cream.');
	m.add('Line a 26cm ovenproof frying pan or pie dish with half of the pastry. Scatter the custard powder over the top, then spoon in the apple mixture. Top with the remaining pastry, trim any excess from the top layer that doesn’t match up with the bottom and press to seal. Cut a cross in the top of the pastry using a sharp knife. Brush the pastry with the beaten egg then scatter with the demerara sugar. ');
	m.add('Bake for 40 minutes or until the pastry is golden. Rest for 30 minutes before serving.');


