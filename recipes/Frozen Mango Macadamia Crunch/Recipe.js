const recipeData = {"title":"Frozen Mango Macadamia Crunch","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Frozen Mango Macadamia Crunch`,`Dessert`,`Cool down over the holiday season with the incredibly delicious macadamia recipe that uses a frozen mango mixture to make Mango Macadamia Crunch ice cream.`);

i = new info('Prep Time','30 min');
  
i = new serving('Yield', 12, 'Serves');

i = new info('Derivative','Recipes.com.au');

i = new ingredient('');
	i.add(100, 'g butternut snap cookies');
	i.add(45, 'g roasted macadamias');
	i.add(20, 'g butter','melted');
	i.add(1200, 'g mangoes','chopped');
	i.add(2, ' tbsp lime juice');
	i.add(375, 'ml  thickened cream');
	i.add(395, 'g sweetened condensed milk');
	i.add('Mango slices, macadamias, toasted coconut flakes and lime zest','for garnish');

m = new method('');
	m.add('Grease a 14cm x 22cm loaf pan. Line base and sides with 2 layers of baking paper, extending paper 10cm over the edges. Process mango and half the juice until smooth.');
	m.add('Beat the cream in a bowl with an electric mixer until softly whipped. Gradually add condensed milk and remaining juice; beat until thickened.');
	m.add('Drop alternate spoonfuls of mango mixture and cream mixture over the base in pan. Gently swirl the mixtures with a butter knife. Repeat, alternating spoonfuls in layers and swirling each layer. Cover; freeze overnight or until frozen mango mixture is firm.');
	m.add('Process cookies and nuts until finely chopped. Add butter; process until combined. Press biscuit mixture over frozen mango ice cream. Freeze 1 hour.');
	m.add('Turn out onto a board and remove paper. Decorate with extra mango slices, chopped macadamias, shaved coconut and lime zest.');


