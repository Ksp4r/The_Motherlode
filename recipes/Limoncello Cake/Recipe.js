const recipeData = {"title":"Limoncello Cake","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake","Alcoholic"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Lemon","Vanilla"],"keyword":[]}

//Version 2.3.1






h = new header(`Limoncello Cake`,`Dessert`);
	h.add('This Limoncello Cake is supremely moist, delightfully easy and just bursting with bright lemon flavor. This moist and fluffy cake with a blend of citrusy, yet sweet vanilla flavors all drizzled with a limoncello glaze is seriously spectacular! Enjoy with your morning coffee, serve it with a tray of tea for an afternoon treat, or as dessert with after dinner drinks.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','45 min');

i = new serving('Yield', 10, 'Slices');

i = new info('Derivative','Mom on Timeout');

i = new ingredient();
	i.add(1.75, ' cup plain flour');
	i.add(2, ' tsp baking powder');
	i.add(0.5, ' tsp salt');
	i.add(0.5, ' cup canola / vegetable oil','');
	i.add(1, ' cup sugar');
	i.add(3, ' tbsp ' + lnk('Limoncello'),'homemade or store bought');
	i.add(1, ' cup sour cream','room temperature');
	i.add(2, ' eggs','room temperature');
	i.add(1, ' tbsp lemon zest');
	i.add(0.5, ' tsp lemon extract','or vanilla extract');
	i.add(0.5, ' tsp vanilla extract');
	i.add(3, ' drops yellow food colouring','optional');

i = new ingredient('Limoncello Glaze:');
	i.add(1, ' cup icing sugar','sifted');
	i.add(3, ' tbsp ' + lnk('Limoncello'),'homemade or store bought');
	
m = new method();
	m.add('Preheat oven to 175&deg;C. Spray a 22.5 x 12.5cm loaf pan with non-stick cooking spray and line with baking paper.');
	m.add('In a large bowl, whisk together the flour, baking powder and salt.');
	m.add('In a medium bowl, whisk together oil, sugar, sour cream, limoncello, lemon zest, eggs, lemon extract, vanilla extract and yellow food coloring.');
	m.add('Carefully add the wet ingredients to the flour mixture and whisk together just until combined. <note-ref>Be careful not to over mix.</note-ref> Transfer the batter to the prepared pan and smooth top.');
	m.add('Bake for 45 to 55 minutes or until a toothpick inserted into the center of the cake comes out with moist crumbs.');
	m.add('Let the cake rest in the pan for 10 minutes before carefully removing and transferring to a cooling rack. Allow the cake to cool completely before adding the glaze.');

m = new method('Prepare the Glaze:');
	m.add('Whisk the powdered sugar and limoncello together until no lumps remain. <note-ref>Add extra icing sugar, a tablespoon at a time, if too thin. Add extra Limoncello, a teaspoon at a time, if too thick.</note-ref>');
	m.add('Drizzle glaze over the top of the cooled cake. Let the glaze set before slicing and serving.');

n = new notes();
	n.add('You can store leftovers of this cake in an airtight container on your counter for 2 days. For longer lasting freshness, store in the refrigerator for up to a week.');
		n.write('You can also freeze this recipe:');
			n.sub('Let the cake cool fully then seal in a freezer safe container and store for 4-6 months.');
			n.sub('Let the cake thaw and make the glaze when you plan to serve the cake.');
			n.sub('You can even freeze the cake in individual slices, so you only have to defrost a piece at a time when you’re craving a sweet treat but don’t want a whole cake!');

n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 394;
	n.carbs.g = 54;
	n.protein.g = 4;
	n.fat.g = 17;
	n.sfat.g = 3;
	n.chol.mg = 46;
	n.Na.mg = 138;
	n.K.mg = 147;
	n.fibre.g = 1;
	n.sugar.g = 36;
	n.vitA.IU = 191;
	n.vitC.mg = 1;
	n.Ca.mg = 67;
	n.Fe.mg = 1;
n.show();


