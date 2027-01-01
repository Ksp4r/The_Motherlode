const recipeData = {"title":"Chicken & Chive Pot Pies","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chicken & Chive Pot Pies`,`Main`,`These chicken pot poies are the ultimate comfort food to share with the family. From the very first bite, you’ll be filled with a satisfying warmth - like you’re being hugged from the inside out!`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '25 min');

i = new info('Yields:');
	i.add(4, 'Pies');

i = new info('Derivative','Donna Hay');

i = new ingredient('');
	i.add(1/3, ' cup plain flour');
	i.add('Sea salt & cracked black pepper');
	i.add(1000, 'g chicken thigh fillets<note-ref>, trimmed & chopped</note-ref>');
	i.add(1, ' tbsp olive oil');
	i.add(1.5, ' cups single cream');
	i.add(4, ' spring onions<note-ref>, thinly sliced</note-ref>');
	i.add(0.25, ' cup chives<note-ref>, finely chopped</note-ref>');
	i.add(0.25, ' cup flat leaf parsley<note-ref>, chopped</note-ref>');
	i.add(1, ' tsp lemon rind<note-ref>, finely grated</note-ref>');
	i.add(2, ' sheets all-butter puff pastry<note-ref>, defrosted</note-ref>');
	i.add(1, ' egg<note-ref>, lightly beaten</note-ref>');

m = new method('');
	m.add('Preheat the oven to 200&deg;C. Place the flour, salt & pepper in a large bowl. Add the chicken, toss to coat and shake off any excess flour. Heat the oil in a large frying pan over high heat. Cook the chicken, in two batches, for 6-8 minutes, or until golden brown.');
	m.add('Add the cream to the pan, bring to the boil and cook for 2-3 minutes, or until reduced and thickened slightly. Add the spring onion, chives, parsley and lemon rind and stir to combine. Remove from heat and set aside. ');
	m.add('Using the top of 4 x 1&frac12; cup ramekins as a guide, cut 4 circles from the pastry. Divide the chicken mixture between ramekins, top with they pastry and brush with egg. Using a small sharp knife, cut a cross into the top of each pie. Place on and oven tray and cook for 20-25 minutes of until the pastry is puffed and golden. serve and enjoy.<note-ref> Note 2</note-ref>');

n = new notes();
	n.add('For a little variety, add 1 cup of your favorite mushrooms, chopped, when you cook the chicken.');
	n.add('You can make this ahead of time. Keep the uncooked pies refrigerated for up to a day before baking.');
	n.add('If you don’t have a round cutter for the pastry, use a small bowl or mug as a guide.');
	n.add('Top the pie with sheets of crumbled filo pastry, finished with butter, for a crunchy (and speedy) cheat.');
	


