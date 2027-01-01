const recipeData = {"title":"Pastitsio","version":"2.4.0","type":"Main","meal":["Main","Pasta"],"style":["Greek"],"diet":["Nut Free"],"hero":["Beef Mince"],"keyword":[]}

//Version 2.4.0






h = new header(`Pastitsio`,`Main`);
	h.add('Greece’s answer to Italian Lasagna! This traditional Greek dish is made with layers of pasta topped with a rich meat sauce perfumed with a hint of cinnamon and clove, topped with a thick layer of cheese sauce.');
	h.add('For neat layers, arrange the pasta so they’re all going in one direction, and rest the baked Pastitsio for 15 minutes before slicing.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','2 hrs');

i = new serving('Yield', 8, 'Serves');;

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Meat Sauce:');
	i.add(2, ' tbsp olive oil');
	i.add(3, ' cloves garlic','finely minced');
	i.add(2, ' red onions','or yellow / brown, finely chopped');
	i.add(1, ' kg beef mince');
	i.add(185, 'ml red wine','dry, note 1');
	i.add(800, 'g crushed tomato');
	i.add(2, ' cubes beef buillon');
	i.add(2, ' tbsp tomato paste');
	i.add(1, ' tsp sugar');
	i.add(1, ' bay leaf');
	i.add(0.5, ' tsp ground cinnamon');
	i.add(1, ' cinnamon stick','or &frac12; tsp ground cinnamon');
	i.add(0.25, ' tsp ground cloves');
	i.add(0.75, ' tsp salt');
	i.add(1, ' tsp black pepper');

i = new ingredient('Pasta:');
	i.add(400, 'g Pastitsio No.2 / Greek bucatini','or small ziti / penne / bucatini, note 2');
	i.add(120, 'g feta','crumbled')
	i.add(2, ' egg whites')

i = new ingredient('Greek Bechamel:');
	i.add(100, 'g unsalted butter');
	i.add(110, 'g plain four');
	i.add(1000, 'ml milk');
	i.add(0.125, ' tsp nutmeg');
	i.add(0.5, ' tsp salt');
	i.add(100, 'g Kefalotyri','finely shredded, note 3');
	i.add(2, ' egg yolks');

i = new ingredient('Topping:');
	i.add(75, 'g Kefalotyri','finely grated, note 3');

m = new method('Prepare the Meat Sauce:');
	m.add('Heat the oil in a large pot over high heat. Add the garlic and onion and cook for 2 - 3 minutes until onion is softened. Add the beef and cook, breaking it up as you go, until brown.');
	m.add('Add the wine and cook for 3 minutes until mostly evaporated.');
	m.add('Add the remaining Meat Sauce ingredients, stir well and bring to a simmer. Reduce heat so it’s simmering gently and cook for 45 minutes - 1 hour, stirring ocassionally until liquid is mostly gone. <note-ref>It should be a thick mixture with little liquid, not saucy like spaghetti bolognese. See note 4.</note-ref>');
	m.add('Remove from heat and cool, uncovered, for at least 30 minutes, but preferably to room temperature, before assembling.');

m = new method('Prepare the Béchamel: ','(Note 5)');
	m.add('Melt the butter in a large saucepan over medium heat. Add flour and stir for 1 minute.');
	m.add('Slowly pour half the milk in while stirring. <note-ref>It should turn into a wet paste.</note-ref> While stirring, pour in remaining milk. <note-ref>The paste should easily dissolve so it’s lump-free. If not, just whisk vigorously.</note-ref>');
	m.add('Cook, stirring so the base doesn’t catch, for 5 minutes or until thick enough to coat the back of a wooden spoon thickly and you can draw a path across it with your finger.');
	m.add('Remove from stove. Stir in nutmeg, cheese and salt.');
	m.add('Leave to cool for 5 minutes. Then whisk in egg yolks quickly. Place lid on and set aside. <note-ref>If sauce cools and gets too thick to pour, just reheat over low heat until pourable.</note-ref>');

m = new method('Prepare the Pasta: ','(Note 6)');
	m.add('When you’re ready to assemble, cook the pasta per packet instructions, minus 1 minute.');
	m.add('Drain, then return to the pot. Leave to cool for 3 minutes, then stir through egg whites. Gently stir through crumbled feta.');

m = new method('Assemble & Bake:');
	m.add('Preheat oven to 180&deg;C. Place the pasta in a 33 x 22 x 7cm baking dish, arranging them so they are all going in the same direction as best you can, <note-ref>for visual effect when sliced,</note-ref> and making the surface as level as you can.');
	m.add('Top with Meat Sauce, then smooth the surface.');
	m.add('Pour over Béchamel Sauce, then sprinkle over the cheese.');
	m.add('Bake 30 min or until crust turns golden.');
	m.add('Cool for at least 10 minutes so you can cut neat slices with the layers neatly visible and serve!');

n = new notes();
	n.add('Any dry red wine is fine here. If you can’t consume alcohol, substitute with liquid beef or chicken broth.');
	n.add('Traditional pastitsio pasta is a thick tubular pasta called “Pastitsio No.2 pasta”, sometimes also referred to as Greek bucatini. It is thicker than Italian bucatini. Find it at European/Greek delis. Substitute with small penne or ziti, or normal Italian bucatini for a similar look. Otherwise, any pasta is fine!');
	n.add('Kefalotyri is a Greek sheep or goat’s milk cheese, similar to Parmesan but not as salty. Substitute with Parmesan or Romano cheese.');
	n.add('You want the meat sauce very thick with barely any sauce in order to achieve neat layers. If it’s too loose, it will run down into the pasta and discolour it, as well as making the pasta slippery so it doesn’t hold together when you slice it. But even if your slices don’t cut as neatly, it doesn’t affect flavour!');
	n.add('Greek Béchamel is thicker than the cheese sauce used to top Italian lasagna both in consistency and thickness of the layer. The egg yolks help it set more when baked so it doesn’t ooze when you cut a slice.');
	n.add('The purpose of the egg whites is to help the pasta set better so you can cut neat slices with distinct layers. Do this just before assembling so the egg whites don’t dry out before baking.');
	n.add('Cooked Pastitsio keeps perfectly in the fridge for 4 to 5 days, or freezer for 3 months (thaw then reheat, covered, in the oven).');

n = new nutrition();
	n.energy.cals = 597;
	n.carbs.g = 48;
	n.protein.g = 35;
	n.fat.g = 28;
	n.sfat.g = 13;
	n.chol.mg = 137;
	n.Na.mg = 1062;
	n.K.mg = 786;
	n.fibre.g = 4;
	n.sugar.g = 7;
	n.vitA.IU = 651;
	n.vitC.mg = 10;
	n.Ca.mg = 250;
	n.Fe.mg = 5;
n.show();


