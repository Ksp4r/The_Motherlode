const recipeData = {"title":"Borek","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Borek`,`Main`);
	h.add('If you think this Borek looks amazing, just wait until you taste it!! A spiced lamb filling littered with pine nuts and currants encased in layers up on layers of flaky filo pastry arranged in a dramatic spiral, this pastry goes by various names incuding burek, bourekas, and byrek. It’s an excellent return on effort, looking so much more difficult than it actually is to make!');

i = new info('Prep Time', '30 min');

i = new info('Cook Time', '1 hr');

i = new info('Cool Time', '20 min');

i = new serving('Yield', 5, 'Serves');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('Lamb Filling:');
	i.add(2, ' tbsp olive oil');
	i.add(1, ' small onion<note-ref>, finely diced</note-ref>');
	i.add(2, ' cloves garlic<note-ref>, finely minced</note-ref>');
	i.add(600, 'g lamb mince<note-ref>, substitute beef</note-ref>');
	i.add(1.5, ' tsp ground cumin');
	i.add(0.75, ' tsp each ground coriander, cinnamon and paprika');
	i.add(0.5, ' tsp allspice');
	i.add(0.5, ' tsp cayenne pepper / turkish red pepper flakes ');
	i.add(0.5, ' tsp black pepper');
	i.add(1.25, ' tsp cooking salt');
	i.add(1/3, ' cup currants / raisins / sultanas<note-ref>, roughly chopped</note-ref>');
	i.add(1/3, ' cup pine nuts<note-ref>, toasted, Note 1</note-ref>');
	i.add(1, ' cup tomato passata');
	i.add(0.25, ' cup water');
i = new ingredient('Yoghurt Wash:');
	i.add(1, ' egg');
	i.add(2, ' tbsp plain yoghurt');
	i.add(30, 'g unsalted butter','melted');
i = new ingredient('Pastry:');
	i.add(12, ' sheets phyllo pastry<note-ref>, Note 2</note-ref>');
	i.add(1.5, ' tbsp unsalted butter<note-ref>, ~25g, melted and cooled</note-ref>');
	i.add('white sesame seeds','optional');
i = new ingredient('Lemon Yoghurt Sauce:');
	i.add(1, ' cup plain yoghurt');
	i.add(0.25, ' tsp garlic<note-ref>, finely grated</note-ref>');
	i.add(1, ' tbsp lemon juice');
	i.add(1, ' tbsp extra virgin olive oil');
	i.add(1, ' pinch salt');


m = new method('Lamb Filling:');
	m.add('Heat oil on high in a large skillet. Cook onion and garlic for 2 to 3 minutes until softened.');
	m.add('Add lamb and cook lamb, breaking it up as you go, until mostly changes from pink to brown. Then add all the spices and cook for 1 minute.');
	m.add('Add tomato passata and water, mix. Then add currants and pine nuts. Bring to simmer, turn heat down to medium low and cook until liquid reduces so the mixture is moist but not watery.');
	m.add('Remove from stove and allow to fully cool before using.');

m = new method('Lemon Yoghurt Sauce:');
	m.add('Mix ingredients in a small bowl. Set aside for at least 20 minutes.');

m = new method('Yoghurt Wash:');
	m.add('Mix ingredients until combined.<note-ref>, Note 3</note-ref>');

m = new method('Rolling Tubes:');
	m.add('Preheat oven to 200&deg;C.');
	m.add('Open the filo pastry packet and unroll the pastry. Peel one layer off and place on a piece of baking / parchment paper. Cover the remainder with a lightweight damp tea towel to stop them from drying out.');
	m.add('Drizzle / flick yogurt wash across filo using a pastry brush. Then lightly brush across surface in a thin layer. You don’t need to cover every inch, just mostly cover the surface.');
	m.add('Top with another filo pastry sheet, and brush this too with yogurt wash. Then repeat so you have 4 layers in total, but do not brush the last filo with yogurt wash once laid.');
	m.add('Place &frac13; of the Lamb filling along the bottom edge. Using the aid of a long kitchen knife to get it started, roll up into a log. Doesn’t need to be tight and don’t try, as the pastry is delicate.');
	m.add('Repeat to make 3 logs, using all the Filling.');

m = new method('Shape and Bake:');
	m.add('Take one log and place on a piece of baking / parchment paper. Coil into a spiral. Join a second log to the first by stuffing the ends inside each other, using yogurt wash to adhere. Continue forming the spiral. Log sides should be in contact but not tightly squished.');
	m.add('Brush a 26cm cast iron skillet with melted butter. Then use the paper to transfer the borek into the skillet, and slide the paper out.<note-ref>, Note 4</note-ref>');
	m.add('Brush the top with butter, sprinkle with sesame seeds.');
	m.add('Bake for 40 minutes or until pastry is golden.');
	m.add('Remove from oven. Cut wedges like pie. Serve with Lemon Yogurt Sauce!');

n = new notes();
	m.add('Preheat skillet (no oil) over medium high heat. Add pine nuts and cook, stirring / shaking regularly, until golden and smelling nutty. Remove from skillet straight away otherwise they will burn.');
	m.add('Thaw Phyllo pastry overnight in the fridge. Don’t try to rush the thawing by placing it in a warm place. It makes the pastry brittle. Handle with care, as it is less pliable than refrigerated pastry.');
	m.add('It will look a bit curdled and congealed, that’s normal. If it becomes too thick and cold, warm to loosen. Ensure it is only warm when you use - if hot, it will make the filo soggy.');
	m.add('My 26cm cast iron skillet is the perfect size to fill with a Borek spiral made with 3 sheets of filo pastry. Any similar size round baking dish - such as a tart pan or large pie dish - will work just fine. You can even free form it on a baking tray because the Borek will not spread when baking.');
	m.add('You can keep borek in the fridge. However the pastry will soften. Reheat slices in a 200&deg;C oven for 10 - 15 minutes, or microwave (but will go soggy).');
	m.add('You can assemble Borek and freeze. Cook straight from frozen or thaw and bake. You can also make ahead and keep in fridge before baking but I would minimise the time before cooking to ensure the filling doesn’t start to soak the pastry and make it soggy.');

n = new nutrition();
	n.energy.cals = 704;
	n.protein.g = 27;
	n.fat.g = 51;
	n.sfat.g = 19;
	n.chol.mg = 115;
	n.carbs.g = 36;
	n.sugar.g = 12;
	n.fibre.g = 3;
	n.Fe.mg = 5;
	n.Na.mg = 920;
	n.K.mg = 716;
	n.Ca.mg = 132;
	n.vitA.IU = 381;
	n.vitC.mg = 9;
n.show();
	


