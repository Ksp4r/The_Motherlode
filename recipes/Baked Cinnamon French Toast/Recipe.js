const recipeData = {"title":"Baked Cinnamon French Toast","version":"3.0.0","type":"Breakfast","meal":["Breakfast"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Cinnamon","Vanilla"],"keyword":["Fast"]}

//Version 3.0.0






h = new header(`Baked Cinnamon French Toast`,`Breakfast`);
	h.add(`Cinnamon flavoured french toast.... but baked. ?\(0.0)/?`);

new info('Prep Time','20 min');

new info('Cook Time','30 min');

new serving('Yield', 13, 'Slices');

{let i = new ingredient('');
	i.add(0.5, ' cup sugar');
	i.add(1, ' tbsp cinnamon');
	i.add(16, ' slices white bread');
	i.add(113, 'g unsalted butter','softened');
	i.add(3, ' cups milk');
	i.add(6, ' eggs');
	i.add(0.5, ' tsp salt');
	i.add(2, ' tsp vanilla');

}

m = new method('');
	m.add('Preheat the oven to 230&deg;C');
	m.add('Mix cinnamon and sugar in a bowl.');
	m.add('Line 2 baking sheets with Aluminium foil.');
	m.add('Place the bread on the foil, spreading 1tsp of butter on each slice.');
	m.add('Sprinkle the cinnamon mixture over the bread.<note-ref>1 tsp per slice');
	m.add('Toast the bread in the oven for 7-10 minutes until golden and caramelised on top, then set aside.');
	m.add('Reduce oven to 190&deg;C.');
	m.add('Butter a large baking dish and arrange the toast in the dish.');
	m.add('Whisk milk, eggs, salt and Vanilla in a bowl, pour over the toast and let stand for 15 minutes.');
	m.add('Sprinkle any leftover cinnamon mixture on top, then bake for 30 minutes until no liquid seeps out of the toast.');
	m.add('Serve and Enjoy.');


