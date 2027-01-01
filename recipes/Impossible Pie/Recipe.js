const recipeData = {"title":"Impossible Pie","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Impossible Pie`,`Dessert`,`The easiest pie you will ever bake! It magically forms its own crust plus two delicious layers while baking.`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '1, ' hr');

i = new serving('Yield', 8, 'Slices');

i = new info('Derivative','Simply Stacie');


i = new ingredient('');
	i.add(0.5, ' cup salted butter<note-ref>, softened</note-ref>');
	i.add(0.5, ' cup plain flour');
	i.add(1, ' cup sugar');
	i.add(2, ' tsp vanilla extract');
	i.add(4, ' eggs');
	i.add(2, ' cups milk');
	i.add(1, ' cup shredded sweeteened coconut');

m = new method('');
	m.add('Preheat oven to 175&deg;C. Add all ingredients to a large bowl and beat together until combined.');
	m.add('Pour mixture into a 22.5cm greased pie pan. Bake for 1 hour or until centre is firm and pie is golden.');
	m.add('Cool on a cooling rack and then put in the fridge until ready to serve. <note-ref>I recommend waiting a few hours so the pie has a chance to firm up.</note-ref>');

n = new notes();
	n.add('Mix the butter, sugar, flour and vanilla together first. Then add the eggs and milk. This is helpful to prevent clumping.');
	n.add('Place a baking sheet under the pie in case it runs over the top while baking.');

n = new nutrition();
	n.serve = '1 slice';
	n.energy = '345cal';
	n.protein.v = '6g';
	n.fat.v = '18g';	
	n.sfat.v = '12g';
	n.chol.v = '128mg';
	n.carbs.v = '40g';
	n.sugar.v = '32g';
	n.fibre.v = '1g';
	n.Na.v = '186mg';
n.show();
	


