const recipeData = {"title":"Chicken Penne Pasta","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chicken Penne Pasta`,`Main`,``);

i = new info('Prep Time', '20 min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Good Tase');

i = new ingredient('');
	i.add(400, 'g penne rigate');
	i.add(1, ' tbsp olive oil');
	i.add(2, ' rashers bacon<note-ref>, rind removed, very thinly sliced</note-ref>');
	i.add(600, 'g chicken thigh fillet<note-ref>, excess fat trimmed, coarsely chopped</note-ref>');
	i.add(20, 'g butter');
	i.add(2, ' cloves garlic<note-ref>, minced</note-ref>');
	i.add(4, ' shallots<note-ref>, ends trimmed, thinly sliced</note-ref>');
	i.add(75, 'g sliced mushrooms');
	i.add(2, ' tsp Dijon mustard');
	i.add(80, 'ml white wine');
	i.add(0.5, ' tsp chicken stock powder');
	i.add(300, 'ml pouring cream');
	i.add(0.25, ' cup fresh continental parsley<note-ref>, chopped</note-ref>');
	i.add('Garlic bread<note-ref>, to serve</note-ref>');

m = new method('');
	m.add('Cook the pasta in a large saucepan of salted boiling water following packet directions or until al dente. Drain.');
	m.add('Meanwhile, heat the oil in a deep frying pan over medium-high heat. Add the bacon. Cook for 3-4 minutes or until crisp. Transfer to a plate lined with paper towel.');
	m.add('Add the chicken to the frying pan. Cook, stirring occasionally, for 5 minutes or until light golden. Transfer to a plate.');
	m.add('Heat the butter in the frying pan until foaming. Stir in the garlic, shallot, mushroom and mustard. Cook, stirring, for 2 minutes or until the mushroom softens slightly.');
	m.add('Add the wine and stock powder. Cook for 2 minutes or until the liquid almost evaporates. Stir in the chicken and cream. Simmer for 5 minutes or until the sauce thickens.');
	m.add('Stir in the pasta. Sprinkle with the bacon and parsley. Serve with garlic bread.');

n = new nutrition();
	n.energy = '3,591kJ';
	n.protein.v = '48.1g';
	n.fat.v = '35.2g';	
	n.sfat.v = '15.5g';
	n.chol.v = '0.2g';
	n.carbs.v = '81.8g';
	n.sugar.v = '6.4g';
	n.fibre.v = '4.4g';
	n.Fe.v = '5.5mg';
	n.Na.v = '413.6mg';
	n.K.v = '804.3mg';
	n.Ca.v = '75.8mg';
	n.vitA.v = '312.7μg';
	n.vitC.v = '8mg';
n.show();
	


