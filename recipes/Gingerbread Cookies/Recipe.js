const recipeData = {"title":"Gingerbread Cookies","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Gingerbread Cookies`,`Dessert`,`A lightly spicy and buttery Gingerbread Cookie that isn’t too bitter, isn’t too sweet and is soft all the way through. Perfection.`);

i = new info('Prep Time', '2, ' hrs 20 min');

	 i = new info('Cook Time', '8 min');

	 i = new serving('Yield', 24, 'Cookies');

	 i = new info('Derivative','Lauren’s Latest');

i = new ingredient('');
	i.add(1, ' cup butter<note-ref>, softened</note-ref>');
	i.add(0.75, ' cup brown sugar<note-ref>, packed</note-ref>');
	i.add(2, ' tsp vanilla');
	i.add(1, ' large egg');
	i.add(0.25, ' cup unsulfured molasses');
	i.add(3, ' cups plain flour<note-ref>, + 2 tbsp</note-ref>');
	i.add(0.75, ' tsp bicarb soda');
	i.add(1.5, ' tsp ground ginger');
	i.add(2, ' tsp cinnamon');
	i.add(0.25, ' tsp cloves');
	i.add(0.5, ' tsp ground nutmeg');
	i.add(0.5, ' tsp salt');

m = new method('');
	m.add('In the bowl of a stand mixer, cream butter and sugar together. Stir in egg, vanilla and molasses. Scrape the sides and mix again until mixture is uniform.');
	m.add('In a separate bowl, whisk remaining dry ingredients together. Slowly incorporate to the butter sugar mixture and stir on low until just combined. Scrape the sides, especially the bottom of the bowl and mix again to ensure an even dough.');
	m.add('Form dough into large disc, wrap in plastic wrap and refrigerate 2 hours to overnight.');
	m.add('Preheat oven to 175&deg;C. Roll chilled dough out onto floured board to be 8mm thick. Cut different shapes using cookie cutters and place onto parchment paper lined baking sheets.');
	m.add('Bake 7-8 minutes or until lightly puffed without the edges getting dark. Cool 3 minutes on baking sheet before transferring to cooling rack.');
	m.add('Decorate with ' + lnk('Royal Icing','Royal Icing') + ' or anything else you desire. Store in air tight containers for up to 4 days.');

n = new nutrition();
	n.serve = '30g';
	n.energy = '166kcal';
	n.protein.v = '2g';
	n.fat.v = '8g';
	n.sfat.v = '5g';
	n.chol.v = '28mg';
	n.carbs.v = '22g';
	n.sugar.v = '9g';
	n.fibre.v = '1g';
	n.Fe.v = '1mg';
	n.Na.v = '157mg';
	n.K.v = '84mg';
	n.Ca.v = '20mg';
	n.vitA.v = '248IU';
n.show();
	


