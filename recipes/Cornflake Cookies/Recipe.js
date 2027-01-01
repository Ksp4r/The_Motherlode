const recipeData = {"title":"Cornflake Cookies","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Cornflake Cookies`,`Dessert`,`Crispy, chewy Cornflake Cookies! These are a timeless easy sweet treat that only requires 6 simple ingredients, a few minutes, and no oven!`);

i = new info('Prep Time', '2 min');

i = new info('Cook Time', '5 min');

i = new serving('Yield',42, 'Cookies');

i = new info('Derivative','Bellyfull.net');

i = new ingredient('');
	i.add(4, ' tbsp unsalted butter<note-ref>, cubed');
	i.add(1, ' cup creamy peanut butter');
	i.add(1.5, ' cups mini marshmallows');
	i.add(1, ' tsp vanilla extract');
	i.add(1, ' pinch of fine sea salt');
	i.add(6, ' cups plain cornflakes');

m = new method('');
	m.add('Line two large sheet trays with parchment paper, set aside.');
	m.add('Add the butter to a large pot over medium-low heat and let it melt, stirring occasionally. Add the peanut butter, stirring constantly until it melts. Add the marshmallows and stir constantly until melted and the mixture is combined and smooth.<note-ref> Do not let the mixture boil.');
	m.add('Take off the heat and add the vanilla extract and salt, stir until incorporated.');
	m.add('Add the cornflakes and very carefully fold them in until evenly coated in the mixture.<note-ref> Be gentle, so the cornflakes don’t break into pieces.');
	m.add('Using a cookie scoop, make tablespoon-sized mounds of the mixture onto the prepared trays.');
	m.add('Let the cookies sit for about 1 hour on the countertop to set or you can pop them in the fridge and they will set in about 20 minutes. Serve and enjoy!');

n = new nutrition();
	n.energy = '66kcal';
	n.protein.v = '2g';
	n.fat.v = '4g';
	n.sfat.v = '1g';
	n.chol.v = '3mg';
	n.carbs.v = '6g';
	n.sugar.v = '2g';
	n.fibre.v = '1g';
	n.Fe.v = '1mg';
	n.Na.v = '59mg';
	n.K.v = '47mg';
	n.Ca.v = '3mg';
	n.vitA.v = '105IU';
	n.vitC.v = '1mg';
n.show();
	


