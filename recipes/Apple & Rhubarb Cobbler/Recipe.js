const recipeData = {"title":"Apple & Rhubarb Cobbler","version":"2.4.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Apple & Rhubarb Cobbler`);
	h.add(``);

i = new info('Derivative','Some Magazine');

i = new ingredient('Filling:');
	i.add(1000, 'g Granny Smith apples','peeled, cored & chopped');
	i.add(60, 'ml water');
	i.add(2, ' tsp lemon juice');
	i.add(440, 'g rhubarb','trimmed');
	i.add(3, ' tbsp brown sugar');
	i.add(0.5, ' tsp mixed spice');
	i.add(0.5, ' tsp ground cinnamon');

i = new ingredient('Pastry:');
	i.add(150, 'g self raising flour');
	i.add(2, ' tbsp caster sugar');
	i.add(1, ' tsp ground cinnamon');
	i.add(0.25, ' tsp salt');
	i.add(50, 'g butter');
	i.add(`&frac13; cup ${lnk('Buttermilk')}`);
	i.add(1, ' tbsp soft icing sugar');

m = new method('Filling:');
	m.add(`Preheat the oven to 190&deg;C. Combine tha apples, water and lemon juice in a large saucepan.`);
	m.add(`Cook over a medium heat for 5 minutes. Drain the apples, then combine with rhubarb, brown sugar and spices in a 1.5L, ovenproof dish.`);
m = new method('Pastry:');
	m.add(`Blend the flour, caster sugar, cinnamon, salt and butter in a food processor until the mixture is crumbly. Add the buttermilk and process until a dough is formed. Knead on a lightly floured surface until smooth.`,3);
	m.add(`Roll out the dough to 4mm thick and cut out rounds using a scone cutter. Arrange over the filling mixture, overlapping slightly.`);
	m.add(`Bake for 40 - 45 minutes, or until pastry is golden. Sprinkle with icing sugar to finish.`);


