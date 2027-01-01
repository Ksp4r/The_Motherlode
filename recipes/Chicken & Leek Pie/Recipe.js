const recipeData = {"title":"Chicken & Leek Pie","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chicken & Leek Pie`,`Main`,``);

i = new info('Prep Time', '40 min');

i = new info('Bake Time', '25 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','kitchen.ninemsn.com');

i = new ingredient('');
	i.add(1, ' tbsp oil');
	i.add(1, ' small leek<note-ref>, thinly sliced</note-ref>');
	i.add(4, ' rashers rindless bacon <note-ref>, finely chopped</note-ref>');
	i.add(500, 'g chicken mince');
	i.add(1/3, ' cup white wine');
	i.add(3/4, ' cup thickened cream');
	i.add(1, ' tbsp water');
	i.add(2, ' tsp cornflour');
	i.add(1, ' cup mixed vegetables<note-ref>, frozen</note-ref>');
	i.add(2, ' tbsp parsley<note-ref>, chopped</note-ref>');
	i.add(1, ' sheet puff pastry<note-ref>, defrosted</note-ref>');
	i.add(1, ' egg-yolk<note-ref>, for egg wash</note-ref>');
	i.add(2, ' tsp sesame seeds');

m = new method('');
	m.add('Preheat the oven to 200&deg;C. Lightly grease a 6-cup ovenproof dish.');
	m.add('Heat half the oil in a large frying pan on high. Sauté the leek and bacon for 4-5 minutes until leek is tender. Transfer to a plate.');
	m.add('Heat remaining oil in same pan on high. Add mince. Cook for 4-5 minutes, breaking up lumps with the back of a spoon, until browned. Stir in the wine. Simmer for 2 minutes or until almost evaporated. Add cream and simmer for a further 2 minutes.');
	m.add('In a small jug, whisk together water and cornflour to form a smooth paste. Blend into the chicken mixture with vegetables. Bring back to a simmer on medium, stirring, and cook for 3 minutes, or until thickened. Remove from heat. Stir through parsley and season to taste, then cool mixture for 10 minutes.');
	m.add('Spoon the mixture into the prepared dish. Cover with pastry, trimming to fit if necessary. Brush with egg wash and sprinkle with sesame seeds. Cut a few small slits in the pastry to allow steam to escape.<note-ref> Note 1.</note-ref>');
	m.add('Bake for 20-25 minutes, or until puffed and golden. Serve and enjoy.');

n = new notes();
	n.add('For individual pies, spoon mixture into 6 ramekins, top with a square of pastry and bake as directed.');
	


