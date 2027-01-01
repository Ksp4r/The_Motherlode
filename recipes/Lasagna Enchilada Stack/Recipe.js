const recipeData = {"title":"Lasagna Enchilada Stack","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Lasagna Enchilada Stack`,`Main`);
	h.add('An enchilada - layered like a lasagna! Made with ' + lnk('Pork Carnitas') + ', but you can substitute with any shredded or diced (cooked) chicken, beef or pork. This recipe makes 4 generous servings or 6 small servings.');

i = new info('Prep Time', '10 min');

i = new info('Cook Time','25 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(5, ' - 6 tortillas');
	i.add(2, ' cups shredded ' + lnk('Pork Carnitas'));
	i.add(1, ' x 400g can corn');
	i.add(1, ' x 400g can black beans','or red kidney beans');
	i.add(1, ' small red capsicum','diced');
	i.add(1.5, ' + &frac34; cups' + lnk('Enchilada Sauce'),'or store bought sauce, separated');
	i.add(1, ' cup mozzarella','or any other melting cheese, grated');
	i.add('Fresh parsley or coriander','optional garnish, finely chopped');

m = new method('');
	m.add('Preheat oven to 180&deg;C.');
	m.add('Combine the Pork Carnitas, corn, black beans, capsicum and 1&frac12; cups of enchilada sauce in a bowl. Mix to combine.');
	m.add('Spread 1 tbsp of enchilada sauce on the base of a baking dish.');
	m.add('Line the baking dish with tortillas. <note-ref>I find the best way to do this is to cut the tortillas in half, place 2 on the baking dish (with the straight cut side lined to the edge of the baking dish), then cut 1 tortilla into 6 to 8 pieces and use those wedges to fill the gaps.</note-ref>');
	m.add('Spread half the filling across the tortillas.');
	m.add('Top with another layer of tortillas, then spread the remaining filling on top.');
	m.add('Top with a third and final layer of tortillas. Spread remaining enchilada sauce across the top, then sprinkle with mozzarella cheese.');
	m.add('Bake for 20 to 25 minutes until the cheese is melted and started to turn golden.');
	m.add('Let stand for 5 minutes, then garnish with parsley or coriander and serve.');

n = new notes();
	n.add('You can substitute the Pork Carnitas with any shredded or diced cooked chicken, beef or pork. If the meat is not flavoured, I recommend sprinkling some spices on the meat before mixing with the other ingredients:');
	n.sub('1/2 tsp cumin powder');
	n.sub('1/2 tsp paprika');
	n.sub('1/2 tsp dried oregano');
	n.sub('pinch of chilli powder<note-ref>, optional</note-ref>');
	n.sub('salt and pepper.');

n = new nutrition();
	n.serve = 379;
	n.energy.cals = 524;
	n.fat.g = 12.9;
	n.sfat.g = 5.6;
	n.chol.mg = 70;
	n.Na.mg = 667;
	n.K.mg = 659;
	n.carbs.g = 70.5;
	n.fibre.g = 15.2;
	n.sugar.g = 8.4;
	n.protein.g = 39.2;
	n.vitA.IU = 450;
	n.vitC.mg = 50.3;
	n.Ca.mg = 360;
	n.Fe.mg = 11.9;
n.show();


