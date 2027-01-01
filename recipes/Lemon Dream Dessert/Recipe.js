const recipeData = {"title":"Lemon Dream Dessert","version":"2.3.1","type":"Dessert","meal":["Dessert","Cheesecake"],"style":[],"diet":["Vegetarian"],"hero":["Lemon","Vanilla"],"keyword":["No Cooker","Set & Forget"]}

//Version 2.3.1






h = new header(`Lemon Dream Dessert`,`Dessert`);
	h.add('This super easy no-bake cheesecake slice has a creamy lemon centre and a buttery biscuit base.');

i = new info('Prep Time','20 min');

i = new info('Chill Time','4 hrs 30 min');

i = new serving('Yield', 10, 'Slices');

i = new info('Derivative','Taste.com.au');

i = new ingredient();
	i.add(400, 'g plain digestive biscuit','broken');
	i.add(175, 'g salted butter','melted');
	i.add(125, 'g salted butter','room temperature');
	i.add(55, 'g caster sugar');
	i.add(250, 'g cream cheese');
	i.add(150, 'g icing sugar');
	i.add(300, 'ml thickened cream','whipped');
	i.add(0.75, ' cup lemon curd');
	i.add(1, ' tsp vanilla extract');

m = new method();
	m.add('Grease a 26 x 20cm slice pan. Line with baking paper.');
	m.add('Place biscuits in food processor and process until mixture resembles coarse crumbs. Add melted butter and sugar and process until combined. Transfer two-thirds of the mixture to the prepared pan. Use a flat-bottomed glass to press the mixture evenly over the base. Place in the fridge to chill for 30 minutes.');
	m.add('Use a stand mixer with the paddle attachment to beat the cream cheese, softened butter, icing sugar and vanilla until pale and creamy.');
	m.add('Fold the cream cheese and lemon curd through the whipped cream.');
	m.add('Spread cream mixture over the biscuit base and smooth the surface. Sprinkle over remaining biscuit crumb. Place in the fridge to chill for 4 hours or overnight.');

n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 722;
	n.protein.g = 4.4;
	n.fat.g = 50.8;
	n.sfat.g = 30.2;
	n.chol.mg = 0.1;
	n.carbs.g = 62.4;
	n.sugar.g = 34.6;
	n.fibre.g = 1.2;
	n.Na.mg = 408.3;
	n.Ca.mg = 31.7;
	n.K.mg = 121.3;
	n.Mg.mg = 2.9;
	n.P.mg = 34;
	n.vitA.IU = 12328;
n.show();


