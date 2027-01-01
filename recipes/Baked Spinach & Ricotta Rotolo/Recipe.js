const recipeData = {"title":"Baked Spinach & Ricotta Rotolo","version":"3.0.0","type":"Main","meal":["Main","Pasta"],"style":[],"diet":["Vegetarian"],"hero":["Spinach","Cheese","Lasagne","Tomato"],"keyword":[]}

//Version 3.0.0






h = new header(`Baked Spinach & Ricotta Rotolo`,`Main`);

new info('Prep Time','30 min');

new info('Cook Time','45 min');

new serving('Yield', 5, 'Serves');

new info('Derivative','RecipeTin Eats');

{let i = new ingredient('');
	i.add(10, ' fresh lasagne sheets','Note 1');
	i.add(1, ' cup mozzarella cheese','shredded');
	i.add(1, ' tbsp olive oil','for drizzling');

i = new ingredient('Filling:');
	i.add(500, 'g frozen spinach','thawed and excess water squeezed out, Note 2');
	i.add(500, 'g ricotta cheese','Note 3');
	i.add(1, ' cup mozzarella cheese','shredded');
	i.add(1, ' egg');
	i.add(0.5, ' cup parmesan cheese','shredded');
	i.add(1, ' clove garlic','crushed');
	i.add(0.25, ' fresh nutmeg','grated');
	i.add(0.75, ' tsp salt');
	i.add(0.5, ' tsp black pepper');

i = new ingredient('Tomato Sauce:');
	i.add(2, ' tbsp olive oil');
	i.add(2, ' cloves garlic','crushed');
	i.add(0.5, ' brown / yellow / white onion','finely diced');
	i.add(3/4, ' tsp salt');
	i.add(0.5, ' tsp black pepper');
	i.add(700, 'g tomato passata','Note 5');
	i.add(1.5, ' cups water');
	i.add(1, ' handful basil leaves','optional');

}
m = new method('Tomato Sauce:');
	m.add('Heat oil in a 25cm ovenproof skillet over medium high heat.<note-ref>, Note 5</note-ref>');
	m.add('Add garlic and sauté for 10 seconds then add onion.');
	m.add('Cook onion until translucent and starting to turn golden, then add the passata, water, salt and pepper.');
	m.add('Simmer for 5 minutes on medium low, then stir through basil. <note-ref>Should be quite thin, the lasagna sheets will absorb water while in the oven so sauce thickens alot in oven.</note-ref>');
	m.add('Scoop out 1 cup of the tomato sauce which will be used to drizzle over the dish at the end. Keep sauce warm.');

m = new method('Filling & Assembly:');
	m.add('Preheat oven to 180&deg;C (all oven types)');
	m.add('Place the filling ingredients in a bowl. Mix well with wooden spoon.');
	m.add('Lay out the lasagne sheet with the shorter end in front of you.');
	m.add('Place &frac13; cup (packed) of filling onto the lasagne sheet. Dab some water on the end furthest away from you (to seal the roll), then roll up starting from the end closest to you. Finish with the seal down. Cut rolls into 3 (so each piece is 3.5cm wide). Place the rolls into the tomato sauce with the filling facing up. Repeat with remaining lasagna sheets until all the Filling is used up.');
	m.add('Drizzle the reserved tomato sauce over (don’t cover completely, leave some exposed).');
	m.add('Cover loosely with foil and bake 30 minutes.');
	m.add('Remove from oven, remove foil. Drizzle with oil and top with mozzarella.');
	m.add('Bake 15 minutes or until the cheese is bubbly and golden and you’ve got some crunchy golden bits on the edges. Serve!');

n = new notes();
	n.label('Lasagna Sheets:');
	n.add('Need to be fresh sheets from the fridge section so they can be rolled up.');
	n.add('Standard 375g packs from Australian grocery store is more than you need - you’ll have about &frac13; leftover (freeze and use in beef, chicken or vegetable lasagna)');
	n.add('Dried sheets - boil them per packet, drain then use.');
	n.add('don’t worry if your lasagne sheets are not exactly the same size (they come in all different sizes). They can be any size as long as they can be cut to size so they are long enough to roll up, then can be cut into 3.5 - 4 cm little logs.');

	n.label('Spinach:');
	n.add('Thaw then grab handfuls and squeeze out excess water, or press through colander.');
	n.add('To use fresh, you’ll need 3 bunches of English spinach - chop off stems, wash throughly, blanch until wilted then finely chop. Squeeze out excess liquid and use per recipe (you need 1.5 cups packed, after water squeezed out).');
	n.add('don’t use spreadable / whipped or smooth ricotta, these are for spreading so they are fluffier and creamier.');
	n.add('Do NOT get Perfect Italiano in tubs from the fridge section! It is offensively bad - powdery and terrible.');

	n.add('Can’t get good ricotta? Use 250g of softened cream cheese and:');
	n.sub('250g cottage cheese.');
	n.sub('250g feta (preferably a creamier fetal like Danish). or 100g cottage cheese + 150g feta.');
	n.sub('Remove the excess water from cottage cheese, using a colander lined with paper towels, for 15 minutes.');

	n.add('You can substitute passata with crushed tomatoes but you will need to add and extra 1 cup of water and simmer for 20 minutes so the tomato breaks down more. ');
	n.add('if you don’t have the right size oven proof skillet, just make the sauce in any frypan then transfer into a baking dish. One way to figure out the right size is to make all the roll ups, stand them upright on a plate then you’ll know how big a baking dish you need.');
	n.add('<strong>To make ahead:</strong> This is best frozen before baking.');
	n.sub('Cool the tomato sauce, then stir in an extra &frac34; cup water (the lasagna sheets hydrate even when not in oven, if you don’t do this, you end up with thick tomato sauce once cooked). ');
	n.sub('Assemble the dish but do not put the cheese on, freeze in an airtight container, then defrost completely. ');
	n.sub('Bake 40 minutes covered (takes longer fridge cold) then top with cheese and bake 15 min per recipe.');

	n.add('If you freeze it after baking it, defrost completely then sprinkle with 2 tbsp of water (most of it over the pasta sauce) per 6 pieces of rotolo before reheating. ');
	n.add('If you reheat it in the microwave, stick it under the grill/broiler for a few minutes (after reheating it) to make the top crunchy again, and I also recommend adding some fresh cheese, just to freshen the dish up. ');
	n.add('To reheat it in the oven, reheat at 180&deg;C (covered with foil) until just warmed through ~ 15 minutes. Then remove the cover, scatter over some fresh cheese then return to oven until the top is crunchy, the cheese melted and the rotolo is heated through.');

n = new nutrition();
	n.energy.cals = 553;
	n.protein.g = 30.6;
	n.fat.g = 22.8;
	n.sfat.g = 9.8;
	n.chol.mg = 93;
	n.carbs.g = 53.8;
	n.sugar.g = 1.6;
	n.fibre.g = 3.9;
	n.Fe.mg = 2.9;
	n.Na.mg = 952;
	n.K.mg = 537;
	n.Ca.mg = 570;
	n.vitA.IU = 6,550;
	n.vitC.mg = 25.6;
n.show();
	


