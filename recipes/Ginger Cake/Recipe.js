const recipeData = {"title":"Ginger Cake","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Ginger Cake`,`Dessert`,`Mary Berry’s Ginger Cake Recipe, or Gingerbread Cake, a delicious traybake dessert with a touch of earthy spices and treacle. it’s moist and light, and so flavourful, a perfect sweet treat for Bonfire Night or the Christmas season.`);

i = new info('Prep Time', '10 min');

	 i = new info('Cook Time', '30 min');

	 i = new serving('Yield', 28, 'Slices');

i = new info('Derivative','Mary Berry

i = new ingredient('');
	i.add(225, 'g self raising flour');
	i.add(100, 'g butter<note-ref>, cubed</note-ref>');
	i.add(100, 'g dark brown sugar');
	i.add(100, 'g black treacle<note-ref>, or molasses</note-ref>');
	i.add(100, 'g golden syrup<note-ref>, or honey</note-ref>');
	i.add(1, ' egg');
	i.add(2, ' tbsp ground ginger');
	i.add(1, ' tsp mixed spices');
	i.add(1, ' tsp bicarb soda');
	i.add(275, 'ml milk');

m = new method('');
	m.add('In a saucepan set over a low heat, add the butter, sugar, black treacle and golden syrup. Use a spatula to mix gently until the butter is melted and the mixture is smooth. Remove from the heat and let it cool slightly.');
	m.add('preheat the oven to 180&deg;C. In a large bowl, sift the flour, add the bicarb of soda, ginger and mixed spices, treacle mixture, beaten egg and milk. Mix well to get a lump-free batter.');
	m.add('Line a 32x20cm baking tray with non-stick paper, and spread the batter evenly. Bake for 30 minutes or until a skewer inserted in the middle comes out clean.');
	m.add('Remove from the oven, leave to cool completely, then slice.');

n = new nutrition();
	n.energy = '100kcal';
	n.protein.v = '2g';
	n.fat.v = '4g';
	n.sfat.v = '2g';
	n.chol.v = '15mg';
	n.carbs.v = '15g';
	n.sugar.v = '9g';
	n.fibre.v = '1g';
	n.Fe.v = '1mg';
	n.Na.v = '72mg';
	n.K.v = '88mg';
	n.Ca.v = '36mg';
	n.vitA.v = '114IU';
	n.vitC.v = '1mg';
n.show();
	


