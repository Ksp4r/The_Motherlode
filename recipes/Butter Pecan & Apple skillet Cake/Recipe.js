const recipeData = {"title":"Butter Pecan & Apple skillet Cake","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Butter Pecan & Apple skillet Cake`,`Dessert`);
	h.add('One slice of this Butter Pecan Apple Skillet Cake and you’ll name this your favorite dessert ever eaten.');
	
i = new info('Prep Time', '15 min');
	
i = new info('Cook Time','45 min');
	
i = new serving('Yield', 8, 'serves');
	
i = new info('Derivative','Shugary Sweets');
	
i = new ingredient('For the Batter:');
	i.add(0.5, ' cup unsalted butter','softened');
	i.add(1.25, ' cup sugar');
	i.add(2, ' large eggs');
	i.add(1, ' tsp vanilla extract');
	i.add(1.5, ' cups plain flour');
	i.add(1.5, ' tsp baking powder');
	i.add(0.5, ' tsp cooking salt');
	i.add(1/3, ' cup sour cream');
	i.add(3.5, ' cups apple','peeled and diced');
	i.add(0.5, ' cup pecans','chopped');
i = new ingredient('');
	i.add(0.25, ' cup sugar', 'to bake');
	i.add(lnk('Bourbon Caramel Sauce'),'optional, to serve');
	i.add('Butter Pecan ice cream','optional, to serve');


m = new method('');
	m.add('Preheat oven to 190&deg;C. Grease a 22.5 - 32.5cm cast iron skillet and set aside');
	m.add('In a large mixing bowl, combine the butter and sugar. Beat together until pale and fluffy. <note-ref>About 3 - 4 minutes.</note-ref>');
	m.add('Add in eggs and vanilla, beat until well combined.');
	m.add('Slowly add in flour, baking powder and salt. Mix until just combined.');
	m.add('Beat in sour cream. Fold in apples and pecans.');
	m.add('Pour batter into prepared skillet. Sprinkle with remaining sugar.');
	m.add('Bake for 40-45 minutes. Allow cake to cool slightly in pan while preparing the sauce, or prepare the sauce while the cake is cooking.');
	m.add('Serve topped with ice cream, drizzled with sauce.');
	
n = new notes();
	n.syrup();
	n.add('When choosing apples, I like granny smith best. However, any apple works great, and there’s no need to peel (unless you like the extra work!');
	n.add('If you’re looking for a few shortcuts, skip the bourbon caramel sauce (I know, I can’t believe I said that), and use a good quality store bought caramel sauce instead.');
	
n = new nutrition();
	n.energy.cals = 579;
	n.carbs.g = 74;
	n.protein.g = 6;
	n.fat.g = 29;
	n.sfat.g = 15;
	n.chol.mg = 111;
	n.Na.mg = 295;
	n.fibre.g = 2;
	n.sugar.g = 54;
n.show();
	


