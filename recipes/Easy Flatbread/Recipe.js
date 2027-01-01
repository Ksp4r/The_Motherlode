const recipeData = {"title":"Easy Flatbread","version":"2.3.1","type":"Side","meal":["Side","loaf"],"style":["Greek"],"diet":["Vegetarian","Nut Free"],"hero":[],"keyword":["Fast"]}

//Version 2.3.1






h = new header(`Easy Flatbread`,`Side`);
	h.add('The dough for this recipe is ridiculously easy to make with only a minute or two of kneading. The bread is soft and pliable so it’s perfect for using as a wrap, stuffed with whatever takes your fancy. It’s also a great make ahead recipe - the dough keeps for around 3 days.');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new info('Rest Time','30 min');

i = new serving('Yield',6, 'Flatbreads');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(300, 'g plain flour','extra for dusting / adjusting');
	i.add(0.5, ' tsp salt');
	i.add(50, 'g unsalted butter');
	i.add(185, 'ml milk');

m = new method();
	m.add('Combine butter and milk and heat, on stove or in microwave, until butter is just melted. Combine 2 cups flour, salt, butter and milk in a bowl.');
	m.add('Sprinkle work surface with flour then knead for a few minutes until it is smooth. <note-ref>It doesn’t need much kneading.</note-ref> Add extra flour if the dough is too sticky.');
	m.add('Wrap with cling wrap and rest at room temperature for 30 minutes or so.');
	m.add('Dust bench top with flour, cut dough into 6 pieces, roll into balls, then roll out into 20cm rounds, 2 - 3 mm thick.');
	m.add('Heat a non stick pan over high heat. <note-ref>No oil. Note 1.</note-ref>');
	m.add('Place one flatbread in the pan, cook for around 1- 1&frac12; minutes. <note-ref>It should puff up dramatically.</note-ref> Once the underside has nice golden patches on it, flip and cook the other side for 45 seconds to 1 minute until the underside has golden spots and it puffs up again.');
	m.add('Stack the cooked bread and keep wrapped with a tea towel - the moisture helps soften the surface, making them even more pliable. Continue to cook with remaining pieces.');
m = new method('Optional Brush:');
	m.add('Brush or spray bread with olive oil or melted butter for a more luxurious finish. Or even with melted butter mixed with minced garlic for a garlic butter version!');

n = new notes();
	n.add('The higher the heat and the thinner the dough, the crispier the crust, though still pliable inside, the thin crispy crust on the outside might crack when you roll it. This is how I make naan. The larger darker brown spots on the bread make it look like authentic naan, just like what you get at Indian restaurants!');
	n.add('Dough keeps in the refrigerator for around 3 days. Roll out the rounds, ready to cook. Just make sure you use baking paper or cling wrap to keep the pieces separated, flour will not suffice. Cooked breads keep really well in the freezer!');

n = new nutrition();
	n.serve = 125;
	n.energy.cals = 370;
	n.carbs.g = 49.9;
	n.protein.g = 8.1;
	n.fat.g = 15.2;
	n.sfat.g = 7.6;
	n.chol.mg = 31;
	n.Na.mg = 386;
	n.fibre.g = 1.7;
	n.sugar.g = 2.2;
n.show();


