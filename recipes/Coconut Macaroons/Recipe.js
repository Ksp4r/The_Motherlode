const recipeData = {"title":"Coconut Macaroons","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Coconut Macaroons`,`Dessert`,`This easy Coconut Macaroons Recipe is perfectly soft and chewy on the inside while crisp and toasty on the outside. Chocolate and/or powdered sugar are optional.`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 32, 'Macaroons');

i = new info('Derivative','Lauren’s Latest');

i = new ingredient('');
	i.add(395, 'g sweetened shredded coconut');
	i.add(415, 'ml sweetened condensed milk');
	i.add(1, ' tsp vanilla extract');
	i.add(2, ' large egg whites<note-ref>, room temperature');
	i.add(0.25, ' tsp salt');
	i.add('Caster sugar<note-ref>, optional, for dusting');

m = new method('');
	m.add('Preheat oven to 180&deg;C. Line two light-colored baking sheets with parchment paper and set aside.');
	m.add('In a large bowl, combine coconut, sweetened condensed milk, and vanilla. Set aside.');
	m.add('In a separate bowl, whip egg whites and salt until medium-firm peaks form. Fold egg whites into the coconut mixture until incorporated well.');
	m.add('Drop by the spoonful onto prepared baking sheets. (I used a tablespoon-size cookie scoop). Bake 20-25 minutes or until bottoms and tops are golden brown.');
	m.add('Dust with powdered sugar for a festive look. Cool completely and store in airtight containers for up to 3 days.');

n = new nutrition();
	n.serve = '1 macaroon';
	n.energy = '103kcal';
	n.protein.v = '2g';
	n.fat.v = '5g';
	n.sfat.v = '5g';
	n.chol.v = '4mg';
	n.carbs.v = '13g';
	n.sugar.v = '12g';
	n.fibre.v = '1g';
	n.Fe.v = '1mg';
	n.Na.v = '70mg';
	n.K.v = '91mg';
	n.Ca.v = '37mg';
	n.vitA.v = '331IU';
	n.vitC.v = '1mg';
n.show();
	


