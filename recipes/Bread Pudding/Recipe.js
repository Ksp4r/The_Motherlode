const recipeData = {"title":"Bread Pudding","version":"2.4.0","type":"Dessert","meal":["Dessert","Pudding"],"style":[],"diet":[],"hero":["Bread"],"keyword":[]}

//Version 2.4.0






h = new header(`Bread Pudding`,`Dessert`);
	h.add('Old fashioned dessert with a sweet custard texture, my Dadís Bread Pudding is irresistible!');
	
i = new info('Prep Time', '15 min');
	
i = new info('Cook Time','25 min');
	
i = new serving('Yield', 16, 'Serves');
	
i = new info('Derivative','Shugary Sweets');
	
i = new ingredient('');
	i.add(12, ' slices white bread','cubed, best stale');
	i.add(0.25, ' cup unsalted butter','melted');
	i.add(1, ' tsp ground cinnamon');
	i.add(0.75, ' cup raisins');
	i.add(6, ' large eggs','beaten');
	i.add(0.75, ' cup sugar');
	i.add(2, ' tsp vanilla extract');
	i.add(0.5, ' tsp cooking salt');
	i.add(3, ' cups milk','hot, whole milk or ' + lnk('Buttermilk','Buttermilk') + ' works best.');
	i.add(1, ' pinch nutmeg');
	i.add(lnk('Lemon Sauce','Lemon Sauce'),'to serve');
	
m = new method('');
	m.add('Preheat oven to 190&deg;C. Lightly butter a 2L baking dish or 20cm square baking pan.');
	m.add('Combine bread cubes with melted butter, cinnamon and raisins. Place in bottom of baking dish. Beat eggs with sugar, vanilla and salt. Add hot milk and pour over bread cubes. Sprinkle with pinch of nutmeg. Bake for 25-30 minutes, until browned. <note-ref>While baking, make the sauce of your choice, or reheat from the fridge.</note-ref>');
	m.add('To serve, drizzle sauce over warm pudding and enjoy.');
	
n = new notes();
	n.syrup();
	n.add('Itís best to use ‚Äúday old bread.‚Äù Meaning, bread that has sat out for a day, becoming slightly stale. If your bread is crazy soft, this dish can get pretty mushy (itís already a soft custard texture).');
	n.write('To firm up fresh bread, bake it in a 190&deg;C oven for about 5 minutes. Dad always used white bread, but challah, brioche, and french bread work too!');
	n.add('To make bread pudding in advance, assemble as directed and cover with foil. Refrigerate overnight or up to 24 hours. Allow to sit at room temperature 30 minutes before baking.');
	n.add('If properly stored in the refrigerator, after baking, bread pudding will keep for 3-4 days.');
	
n = new nutrition();
	n.energy.cals = 302;
	n.carbs.g = 42;
	n.protein.g = 7;
	n.fat.g = 12;
	n.sfat.g = 7;
	n.chol.mg = 108;
	n.Na.mg = 312;
	n.fibre.g = 1;
	n.sugar.g = 28;
n.show();
	


