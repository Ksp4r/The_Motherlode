const recipeData = {"title":"Pesto Feta & Risoni Salad","version":"2.3.1","type":"Side","meal":["Side","Salad","Pasta"],"style":[],"diet":["Vegetarian"],"hero":[],"keyword":["Simple","Fast"]}

//Version 2.3.1






h = new header(`Pesto Feta & Risoni Salad`,`Side`);
	h.add('Risoni, which is pasta shaped like rice, is the perfect base for this nutritious and filling salad.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Taste.com.au');

i = new ingredient();
	i.add(250, 'g dried risoni');
	i.add(1, ' bunch asparagus','woody ends trimmed, sliced 1cm diagonally');
	i.add(150, 'g green beans','topped, sliced 2cm');
	i.add(250, 'g cherry tomatoes','halved');
	i.add(100, 'g feta','crumbled');
	i.add(75, 'g baby rocket leaves');
	i.add(60, 'g basil pesto');
	i.add(1, ' tbsp fresh lemon juice');
	i.add(1, ' tbsp hot water');

m = new method();
	m.add('Cook the pasta in a large saucepan of lightly salted boiling water following packet directions or until al dente. Add the asparagus and beans in the last minute of cooking. Refresh under cold running water. Drain and set aside to cool completely.');
	m.add('Combine the pasta mixture, tomato, feta and rocket in a large bowl. Combine the pesto, lemon juice and water in a small bowl. Add pesto mixture to the pasta mixture and toss to combine.');

n = new notes();
	n.add('Make up to 4 days ahead (don’t add the rocket in step 2). Divide among airtight containers, top with the rocket and store in the fridge.');
	
n = new nutrition();
	n.energy.cals = 387;
	n.protein.g = 15.6;
	n.fat.g = 12.4;
	n.sfat.g = 4.6;
	n.carbs.g = 57.6;
	n.sugar.g = 6.2;
	n.fibre.g = 7.1;
	n.Na.mg = 455.2;
	n.Ca.mg = 231.6;
	n.Mg.mg = 70.1;
	n.K.mg = 554.1;
	n.Fe.mg = 5.2;
	n.Zn = 2.3;
	n.P.mg = 282;
	n.vitA.rdi = '118%';
	n.vitC.mg = 26.6;
n.show();


