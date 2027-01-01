const recipeData = {"title":"Lemon Meringue Pie","version":"2.3.1","type":"Dessert","meal":["Dessert","Pie"],"style":[],"diet":["Vegetarian","Gluten Free"],"hero":["Lemon","Vanilla"],"keyword":["Set & Forget"]}

//Version 2.3.1






h = new header(`Lemon Meringue Pie`,`Dessert`);
	h.add('Aunt Tootsie’s Lemon Meringue Pie - this recipe is a family favorite! It’s an easy pie recipe with homemade lemon filling and meringue. Everyone loves it!');

i = new info('Prep Time','20 min');

i = new info('Cook Time','45 min');

i = new info('Cool Time', '1 hr');

i = new info('Chill Time', '5 hrs');

i = new serving('Yield', 12 ,'Slices');

i = new info('Derivative','Dorothy Kern');

i = new ingredient('For the Filling:');
	i.add(1, ' ' + lnk('All Butter Pie Crust'),'pre-baked and cooled');
	i.add(355, 'ml water');
	i.add(300, 'g sugar');
	i.add(40, 'g cornflour');
	i.add(118, 'ml lemon juice');
	i.add(1, ' tbsp lemon zest');
	i.add(0.5, ' tsp salt');
	i.add(4, ' large egg yolks');
	i.add(42, 'g unsalted butter');

i = new ingredient('For the Meringue:');
	i.add(4, ' large egg whites');
	i.add(0.5, ' tsp cream of tartar');
	i.add(1, ' tsp vanilla extract');
	i.add(100, 'g sugar');

m = new method();
	m.add('Preheat oven to 220&deg;C. Place the crust in a 22.5cm pie plate.');

m = new method('Partially blind bake the crust:');
	m.add('Poke holes in the bottom of the crust with a fork. Line the crust with parchment paper and fill with dried beans or pie weights. <note-ref>Dried rice and lentils work too.</note-ref> If you’re using my pie crust recipe, bake about 20 minutes, checking that the crust is browned. <note-ref>The bottom won’t be completely done yet, that’s ok.</note-ref> If you’re using a Pillsbury crust, it’ll only take about 10 minutes to partially bake. Carefully remove parchment and pie weights.');

m = new method('Prepare the Filling:');
	m.add('Lower the oven to 150&deg;C. Whisk water, sugar, cornflour, salt, lemon juice, and lemon zest in a medium saucepan. Place over medium-low heat and cook, stirring often, until it’s thick and bubbly.');
	m.add('Place egg yolks into a medium sized bowl. Whisk them gently. Once the lemon mixture is thick and bubbly, carefully pour about half the lemon mixture into the egg yolks, whisking constantly, then place the egg mixture back into the pan with the remaining lemon mixture, continuing to whisk. <note-ref>You want to avoid scrambling the eggs.</note-ref> Bring to a gentle boil, then cook for 2 minutes. Remove from heat and stir in the butter until melted.');
	m.add('Strain the mixture to remove any bits of egg. Pour mixture into the prepared pie crust. Cover with plastic wrap while you prepare the meringue and keep it hot (the meringue needs to go onto hot filling).');

m = new method('Prepare the Meringue:')
	m.add('Place egg whites, cream of tartar and vanilla in the bowl of a stand mixer fitted with the whisk attachment. <note-ref>Or you can use a large bowl with a hand mixer.</note-ref> Beat on high speed until soft peaks form, <note-ref>if you remove the beaters the tips curl slightly,</note-ref> and then continue mixing while gradually adding the granulated sugar. Continue mixing until stiff peaks form. <note-ref>They’ll be glossy and stand straight.</note-ref>');

m = new method('Assemble, Bake and Chill:');
	m.add('Spread the meringue on the top of the lemon mixture in decorative peaks, being sure that the meringue touches the crust and no lemon shows through. Bake about 30 minutes or until the meringue is browned. Cool at room temperature for one hour, then chill at least 5 hours before slicing.');

n = new notes();
	n.add('The pie will last a day or two in the refrigerator but tastes better day one.');
	n.add('Make sure to partially pre-bake the crust. You’re going to bake the pie, but at a low temperature just to set the meringue, so the pie crust must be almost fully cooked.');
	n.add('A scary part about making a lemon curd like this is tempering the egg yolks.');
		n.write('Tempering eggs is just a fancy way of saying that you’re getting them ready to put in the hot custard mixture. If you just pour them into the hot lemon mixture, they’ll scramble (ew) so we have to do it slowly.');
		n.write('Pour a bit of the hot mixture into the egg yolks, whisking constantly. Then, pour the egg yolk mixture back into the pot, whisking constantly. Then you can continue making your filling without worrying about scrambled eggs.');
	n.add('To avoid a weepy, watery pie:');
		n.sub('Make sure to make the meringue immediately after making the filling and top the pie while the filling is still hot.');
		n.sub('Make sure to seal the edges of the meringue to the pie crust - no gaps.');
		n.sub('Don’t over bake the meringue.');
		n.sub('Make sure that, when you’re mixing your egg whites, you mix on low while you’re adding the sugar, which will ensure the sugar gets dissolved properly.');
		n.sub('Don’t make meringue pies on high humidity days.');
	n.add('If you don’t like this kind of meringue topping, you can use my ' + lnk('Marshmallow Meringue Frosting') + ' instead. In that case, completely blind bake the pie crust, add the filling, let it cool, then top it with that frosting and torch the tops.');
	
n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 331;
	n.protein.g = 7;
	n.fat.g = 9;
	n.sfat.g = 4;
	n.chol.mg = 83;
	n.Na.mg = 48;
	n.fibre.g = 1;
	n.sugar - 46;
n.show();


