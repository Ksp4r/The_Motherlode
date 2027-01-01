const recipeData = {"title":"Lamb Koftas with Yoghurt Sauce","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Lamb Koftas with Yoghurt Sauce`,`Side`);
	h.add('The smell of Middle Eastern spices while this is cooking is totally intoxicating!! Try this Lamb Kofta recipe once, and you’ll be addicted for life! Traditionally cooked over charcoal, brilliant on the BBQ, but I usually cook these midweek on the stove. Great recipe for gatherings, DIY spread, make ahead.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 8, 'Skewers');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Koftas:');
	i.add(500, 'g lamb mince');
	i.add(0.5, ' onion','grated');
	i.add(0.25, ' cup breadcrumbs','panko preferred');
	i.add(2, ' cloves garlic','crushed');
	i.add(2, ' tbsp fresh coriander','chopped');

i = new ingredient('Spices:');
	i.add(2, ' tsp cumin');
	i.add(2, ' tsp coriander');
	i.add(2, ' tsp paprika');
	i.add(1.5, ' tsp ground cinnamon');
	i.add(1, ' tsp cayenne pepper','optional, reduce to taste');
	i.add(1.5, ' tsp salt');
	i.add(0.5, ' tsp black pepper');

i = new ingredient('Yoghurt sauce:');
	i.add(1, ' cup yoghurt','Greek or thick plain');
	i.add(1, ' tbsp extra virgin olive oil');
	i.add(1, ' clove garlic','crushed');
	i.add(1, ' tsp cumin');
	i.add(1, ' tbsp lemon juice');
	i.add(0.25, ' tsp salt');
	i.add(0.25, ' tsp pepper');

i = new ingredient('To Serve:');
	i.add(8, ' skewers','note 1');
	i.add(8, ' small ' + lnk('Fatbread">Flatbreads') + '','or 4 large, warmed, note 2');

m = new method('');
	m.add('Combine the yogurt sauce ingredients and leave in fridge for at least 20 mninutes for the flavor to develop. <note-ref>Overnight even better!</note-ref>');
	m.add('Grate the onion into the bowl using a standard box grater. Add remaining Kofta ingredients and mix well with your hands.');
	m.add('With damp hands, divide the meat into 8 equal pieces and push and shape the meat onto 8 skewers. <note-ref>Make them smooth (looks nicer), or a bit nubbly (more surface area to brown).</note-ref>');
	m.add('Preheat &frac12; tbsp oil in a large skillet over medium high heat. Cook in batches for 5 minutes in total, turning to brown evenly all over.');
	
m = new method('For the Stove / BBQ:');
	m.add('Cook on medium high for about 6 minutes, rotating to brown all over.');
	
m = new method('For the Broiler / Oven Grill:');
	m.add(' preheat and cook koftas 30cm/10" from heat source for 12 minutes, rotating as needed until lightly browned (you won’t get as good a browning as stove/BBQ).');
	
m = new method('To Serve:');
	m.add('Pile everything onto a platter and make everyone serve themselves, or place on a flatbread with salad and drizzle over more yoghurt sauce.');

n = new notes();
	n.add('If using wooden or bamboo skewers and planning to cook on BBQ grill or under broil/oven grill, soak for for 30 minutes prior to threading meat on.');
	n.add('Any flatbreads that can be wrapped around the koftas will work a treat here. If using small pita breads, stuff each one with 2 koftas (this is enough for a normal meal I find), or make them with 1 kofta each. Or use large flatbreads (like Lebanese bread) and make 1 long one.');

n = new nutrition();
	n.serve = '2 koftas in flatbread';
	n.energy.cals = 305;
	n.carbs.g = 23;
	n.fat.g = 17;
	n.sfat.g = 7;
	n.chol.mg = 50;
	n.Na.mg = 739;
	n.K.mg = 340;
	n.fibre.g = 2;
	n.sugar.g = 2;
	n.vitA.IU = 1838;
	n.vitC.mg = 3;
	n.Ca.mg = 102;
	n.Fe.mg = 3;
n.show();


