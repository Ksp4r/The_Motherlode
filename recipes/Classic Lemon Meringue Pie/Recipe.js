const recipeData = {"title":"Classic Lemon Meringue Pie","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Classic Lemon Meringue Pie`,`Dessert`);
	h.add('This classic Lemon Meringue Pie is the dessert of your dreams. With a tart lemon filling and sweet clouds of meringue, this pie is guaranteed to impress anyone lucky enough to get a slice.');
	
i = new info('Prep Time', '30 min');
	
i = new info('Cook Time', '20 min');
	
i = new serving('Yield', 8, 'Slices');
	
i = new info('Derivative','Shugary Sweet');
	
i = new ingredient('');
	i.add(1, ' ' + lnk('Homemade Pie Crust','Pie Crust') + '','homemade or bought');
	
i = new ingredient('For the Filling:');
	i.add(395, 'g sweetened condensed milk');
	i.add(4, ' egg yolkes');
	i.add(0.5, ' cup lemon juice');
	i.add(2, ' tsp lemon zest');
	
i = new ingredient('For the Meringue:');
	i.add(4, ' egg whites','note 1');
	i.add(1/3, ' cup sugar');
	i.add(0.25, ' tsp cream of tartar');
	i.add(0.25, ' tsp cornflour');
	
m = new method('');
	m.add('Preheat oven to 205&deg;C. Blind bake the pie crust as per package directions. <note-ref> If using ' + lnk('Homemade Pie Crust','Homemade Crust') + ', blind bake as per recipe.</note-ref> Turn oven down to 165&deg;C.');
	m.add('In a large mixing bowl whisk condensed milk with egg yolks. Then slowly stir in lemon juice and zest, until well combined. Pour lemon filling into pie crust and set aside.');
	
m = new method('Make the Meringue, using a Water Bath:');
	m.add('Bring about 1 cup water to simmer in a pot large enough to hold mixing bowl on top of it. Once simmering, turn to Low heat.');
	m.add('In a clean mixing bowl, whisk egg whites and sugar just until frothy. Then place the bowl on top of the simmering pot. Whisk gently, until the sugar is dissolved and the liquid is warm to touch, about 2 to 3 minutes. <note-ref>This will help stabilize the meringue.</note-ref>');
	m.add('Spread the meringue over the lemon filling, making sure to spread it all the way to the edge of the crust, to seal in the lemon layer. Use the back of a spoon to make swirls and peaks in the meringue.');
	m.add('Bake for about 20 minutes, or until the meringue is browning. Remove from oven and allow to cool at room temperature for an hour, before placing in fridge for at least 3 hours to chill.');
	
n = new notes();
	n.add('It is easier to separate the eggs while they are still cold from the fridge. It is crucial to the meringue that no yolk at all finds itís way into the egg whites, ot the meringue will not form properly.');
	n.add('Blind baking the crust in the beginning helps prevent a soggy crust in the end.');
	n.add('Be sure to whisk the egg yolks with the condensed milk first, before adding the lemon juice. This will allow the lemon custard layer to set up properly. If you donít do it in this order, your filling may end up a soupy mess!');
	n.add('The water bath step in making the meringue helps the sugar dissolve, ensuring a more stable meringue.');
	n.add('When spreading the meringue layer on the pie, make sure it goes all the way to the edge of the crust and seals in the lemon layer, so no steam will escape. This helps prevent ‚Äúweeping‚Äù of the meringue, that undesirable watery layer that can form between the meringue and lemon layers.');
	
n = new nutrition();
	n.serve = '1 slice';
	n.energy = '184kcal';
	n.carbs.v = '23g';
	n.protein.v = '5g';
	n.fat.v = '8g';
	n.sfat.v = '3g';
	n.chol.v = '94mg';
	n.Na.v = '131mg';
	n.fibre.v = '1g';
	n.sugar.v = '12g';
n.show();
	


