const recipeData = {"title":"Keto Broccoli Casserole","version":"3.0.0","type":"Side","meal":["Side"],"style":["American"],"diet":["Keto","Low Carb"],"hero":["Broccoli"],"keyword":["Fast"]}

//Version 3.0.0





base = 4;

h = new header(`Keto Broccoli Casserole`);
	h.add(`What makes this delicious broccoli casserole recipe so good is that there are no special ingredients. Everything can be picked up at the grocery store. It is perfect for vegetarians, on its own, as a side to meat dishes and meal prep.`);

new info('Style');

new info('Cook Time','20 min');

new serving('Yield', 4, 'Serves');

new info('Derivative',`My Keto Kitchen`);

i = new ingredient();
	i.add(454, 'g broccoli','cut into florets');
	i.add(114, 'g cream cheese');
	i.add(0.5, ' cup heavy cream');
	i.add(1, ' tbsp butter');
	i.add(2, ' cloves garlic','crushed');
	i.add(0.5, ' tsp salt');
	i.add(0.5, ' tsp pepper');
	i.add(114, 'g cheddar cheese','shredded');

m = new method();
	m.add(`Preheat the oven to 200&deg;C. Steam or boil the broccoli just enough so that it is still crunchy on the inside. Drain well and place into a large mixing bowl. <note-ref>Ensure you drain the broccoli well, removing as much water as possible.</note-ref>`);
	m.add(`Place the garlic, butter, salt, pepper, cream cheese, and heavy cream in a small saucepan. Cook over a medium heat for 7 - 10 minutes, stirring until the cream cheese is melted.`);
	m.add(`Add the sauce into the broccoli, along with &frac12; the cheddar cheese and gently mix. Pour the mixture into a casserole dish and top with the remaining cheddar.`);
	m.add(`Bake for 20 - 30 minutes until the cheese is melted and browned. Serve immediately.`);

n = new notes();
	n.add(`Variations:`);
		n.sub(`If you like adding meat to your casserole, try diced bacon, shredded chicken, or ground beef. Be sure to cook the meat first.`);
		n.sub(`If you like a slightly bitter cream, try adding &frac12; sour cream and &frac12; heavy cream.`);
		n.sub(`Combine mozzaerlla with the cheddar for a starchy consistency, or add a little parmesan for more bite.`);
	n.add(`Keep in the fridge for up to 4 days, or freeze for up to 3 months.`);
		
n = new nutrition();
	n.serve = '200g';
	n.energy.cals = 375;
	n.carbs.g = 7;
	n.protein.g = 12;
	n.fat.g = 33;
	n.sfat.g = 20;
	n.chol.mg = 109;
	n.Na.mg = 631;
	n.K.mg = 447;
	n.fibre.g = 4;
	n.sugar.g = 3;
	n.vitA.IU = 1895;
	n.vitC.mg = 101.6;
	n.Ca.mg = 308;
	n.Fe.mg = 1.1;
	n.show();


