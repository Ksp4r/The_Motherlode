const recipeData = {"title":"Chocolate Buttercream Frosting","version":"3.0.0","type":"Dessert","meal":["Dessert","Frosting"],"style":[],"diet":["Vegetarian","Gluten Free","Nut Free"],"hero":["Cocoa"],"keyword":["No Cooker"]}

//Version 3.0.0






h = new header(`Chocolate Buttercream Frosting`,`Dessert`);
	h.add('The key to ensuring your buttercream comes out fluffy and smooth (rather than dense and gritty) is to beat, beat, beat and to use the right ratio of butter to icing sugar.');

i = new info('Prep Time', '15 min');

i = new serving('Yield', 12,  'Cupcakes');

i = new info('Derivative','RecipeTin Eats');

{let i = new ingredient();
	i.add(200, 'g unsalted butter','softened');
	i.add(300, 'g soft icing sugar','sifted');
	i.add(35, 'g unsweetened cocoa powder','sifted, preferably Dutch processed, note 1');
	i.add(65,'ml milk');
	i.add(1, ' tsp vanilla extract','optional');
}

m = new method();
	m.add('Place butter in the bowl of a stand mixer with paddle attached. Beat for 3 minutes on speed 7 until it becomes pale.');
	m.add('Add half the icing sugar and cocoa powder. Beat for 3 minutes - start slow, increase to speed 7.');
	m.add('Add remaining icing sugar and cocoa powder. Beat again for 3 minutes.');
	m.add('Add milk and vanilla if using. Beat again for 1 minute on speed 7.');
	m.add('Spread onto cakes / cupcakes, or spoon into frosting bag and pipe.');

n = new notes();
	n.add('Dutch processed cocoa powder is a more intense flavour than normal cocoa powder. So you will get a better chocolate flavour.');
	n.add('In Australia, get the packets labelled as Soft icing sugar. Not Pure Icing sugar- that’s for royal icing, the stuff that goes hard that’s used for writing. ');
	n.add('This makes enough to swirl frosting on 12 cupcakes, or frost one 22cm cake (top, sides and filling) a reasonable amount.');
		n.write('To frost cake more generously (or to frost a 2 layer 22cm cake) increase the recipe by 50%.');
	n.add('To make this using chocolate instead of cocoa powder, use 75g 70%+ cocoa dark chocolate. Melt and cool, then whisk in at the end.');

n = new nutrition();
	n.energy.cals = 229;
	n.carbs.g = 27;
	n.protein.g = 1;
	n.fat.g = 14;
	n.sfat.g = 9;
	n.chol.mg = 36;
	n.Na.mg = 123;
	n.K.mg = 66;
	n.fibre.g = 1;
	n.sugar.g = 25;
	n.vitA.IU = 426;
	n.Ca.mg = 15;
	n.Fe.mg = 1;
n.show();


