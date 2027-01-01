const recipeData = {"title":"Almond Cookies","version":"3.0.0","type":"Dessert","meal":["Dessert","Cookies"],"style":[],"diet":["Vegetarian"],"hero":["Almond"],"keyword":[]}

//Version 3.0.0






h = new header(`Almond Cookies`,`Dessert`);
	h.add('Melt-in-your-mouth 2-Ingredient Almond Cookies. The most amazing deliciousnesses of all times! Paleo, vegan, low-carb & absolutely delicious! ');

i = new info('Prep Time','20 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield',30, 'Cookies');

i = new info('Derivative','Greenhealthy Cooking');

{let i = new ingredient('');
	i.add(2, ' cups almond flour');
	i.add(0.5, ' cup maple syrup');

}
m = new method('');
	m.add('Add both ingredients to a bowl and stir until clumps form, then continue with your hand until you reach a dough-like consistency. Depending on how fine your almond flour is ground you may have to add a tiny bit more almond flour or a tiny bit more maple syrup to get to the right consistency. It should be the same as any other sugar cookie dough.');
	m.add('Preheat oven to 120&deg;C');
	m.add('Wrap the dough in parchment paper or cling film and freeze for approximately 15 minutes.');
	m.add('Roll out dough in betweet two pieces of parchment paper the size of your baking sheet to about 0.5cm. Remove top layer of parchment paper.');
	m.add('Cut out cookies and remove excess dough in between shapes with a knife or tooth pick.<note-ref> Note 1');
	m.add('Lift up parchment paper full of cut-out cookies at edges, place on baking sheet.');
	m.add('Repeat the rolling out and cutting out and placing on a second baking sheet until all dough is used up. <note-ref>Use left over dough to form little balls of about 1 tsp dough and place on free space on the baking sheet.</note-ref>');
	m.add('Bake cookies for 15-25 minutes depending on how thick you rolled them out. Keep an eye on them at the 15-minute mark. Almond flour burns easily.');
	m.add('Remove from the oven, lift the parchment paper on the edges and place all the cookies on a cooling rack this way. Let cool completely. Then store in an airtight container.');
	m.add('To make Chocolate Almond Cookies refer to instructions given further up in the blog post.');

n = new notes();
	n.add('To avoid dough from sticking to the cookie cutter, dunk it in water before you cut out the next one.');
	n.label('Substitutions:');
	n.add('No, you cannot use any other flour but almond flour!');
	n.add('Different flours have different chemical compositions. Almond flour is high in protein and fat and low in carbs. ');
	n.add('Wheat flour is low in protein and fat and high in carbs. ');
	n.add('Coconut flour is extremely high in fiber. Flours can NOT simply be exchanged in recipes. ');
	n.add('Hazelnut flour "might" work but I haven’t tested myself.');
	n.add('Maple syrup "might" be exchanged by honey or agave syrup. I haven’t tested it myself though so I can’t guarantee it will work.');

n = new nutrition();
	n.energy.cals = 56;
	n.protein.g = 1;
	n.fat.g = 3;
	n.carbs.g = 5;
	n.sugar.g = 3;
	n.Fe.mg = 0.3;
	n.K.mg = 12;
n.show();



