const recipeData = {"title":"Lemon Meringue Pie Bars","version":"2.3.1","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Gluten Free"],"hero":["Lemon"],"keyword":["Set & Forget"]}

//Version 2.3.1






h = new header(`Lemon Meringue Pie Bars`,`Dessert`);
	h.add('Lemon meringue pie bars are bursting with the citrusy sweet flavor of spring and summer!');

i = new info('Prep Time','30 min');

i = new info('Cook Time', '15 min');

i = new info('Chill Time','2 hrs');

i = new serving('Yield', 16, 'Bars');

i = new info('Derivative','Amanda Formaro');

i = new ingredient();
	i.add(1, ' pie crust','22.5cm');
	i.add(0.5, ' cup cornflour');
	i.add(1, ' cup sugar');
	i.add(0.25, ' tsp salt');
	i.add(1.5, ' cups water','warm');
	i.add(1, ' lemon','zested');
	i.add(0.5, ' cup lemon juice');
	i.add(4, ' egg yolks');
	i.add(14 'g butter');

i = new ingredient('Meringue Topping');
	i.add(4, ' egg whites');
	i.add(1, ' pinch of salt');
	i.add(0.5, ' cup sugar');

m = new method();
	m.add('Preheat the oven to 205&deg;C. Roll out the pie crust and cut to fit the bottom of a 20 x 20cm pan. <note-ref>Cut to be slightly bigger than the bottom since it will shrink as it cooks.</note-ref> Spray the pan with non-stick spray and lay the pie crust dough into the bottom.');
	m.add('Into a 2L saucepan add the cornflour, sugar, and salt and give a quick whisk. Whisk the warm water, lemon juice, and zest into the saucepan. Turn the burner on medium-low. Stir until the mixture begins to boil. Remove from the heat.');
	m.add('In a small bowl, whisk the egg yolks. One Tablespoon at a time, drizzle five Tablespoons of the cornflour mixture into the egg yolks, whisking to avoid clumping.');
	m.add('Next drizzle the warmed egg yolk mixture into the saucepan with the cornflour to fully temper. Return to heat and whisk until thick, without boiling, for about 10 minutes. Add the butter and stir until melted.');
	m.add('Pour the lemon mixture over the unbaked pie crust.');

m = new method('Make the Meringue Topping:');
	m.add('In a large bowl or stand mixture, add the egg whites and pinch of salt. Beat on high speed until soft white peaks form.');
	m.add('Keeping the speed on high, slowly add in sugar 1 tablespoon at a time until all sugar is incorporated. Keep beating until stiff white peaks have formed. This will look similar to the texture of marshmallow fluff, will be glossy, and pull from the bowl during beating in a ribbon-like form. Removing the beater from the bowl should show the meringue holding form in a stiff peak.');
	m.add('Spoon out the meringue topping onto the still warm filling. Use the back of a spoon or a rubber spatula to pat the meringue making the traditional peaks of a lemon meringue.');
	m.add('Bake for 10-15 minutes on the center rack. Remove from the oven when the meringue is set and browning on the tips.');
	m.add('Allow to cool at room temperature for 1 hour, refrigerate and allow to chill for 4 - 8 hours before serving.');
	
n = new notes();
	n.add('These pie bars can be stored in the refrigerator in an air tighter container for up to 3 days.');

n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 163;
	n.carbs.g = 28;
	n.protein.g = 2;
	n.fat.g = 5;
	n.sfat.g = 2;
	n.chol.mg = 51;
	n.Na.mg = 102;
	n.K.mg = 36;
	n.fibre.g = 1;
	n.sugar.g = 19;
	n.vitA.IU = 87;
	n.vitC.mg = 3;
	n.Ca.mg = 10;
	n.Fe.mg = 1;
n.show();


