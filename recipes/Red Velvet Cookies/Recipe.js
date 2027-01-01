const recipeData = {"title":"Red Velvet Cookies","version":"2.4.0","type":"Dessert","meal":["Dessert","Cookies"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":[],"keyword":["Fast"]}

//Version 2.4.0






h = new header(`Red Velvet Cookies`);
	h.add('These cookies have a "cake like" texture so they honestly taste just like a red velvet cupcake, except they’re in cookie form! Which means a higher frosting to "cupcake" ratio AND less calories per serving. The cream cheese frosting is very soft and creamy and stays that way, so a crust does not form.');

i = new info('Prep Time','20 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 20, 'Cookies');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(110, 'g unsalted butter','softened');
	i.add(1, ' tsp banilla bean paste','or extract');
	i.add(220, 'g caster sugar');
	i.add(2, ' eggs','room temperature');
	i.add(0.25, ' cup sour cream','or plain yoghurt');
	i.add(2, ' tbsp cocoa powder');
	i.add(0.75, ' tbsp red food colouring');
	i.add(250, 'g plain flour');
	i.add(1, ' tsp baking powder');

i = new ingredient('Cream Cheese Frosting:');
	i.add(75, 'g unsalted butter','softened');
	i.add(150, 'g cream cheese','softened');
	i.add(1, ' tsp vanilla bean paste','or extract');
	i.add(225, 'g icing sugar');

i = new ingredient('Decoration:');
	i.add('Red sprinkles','optional');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Line two cookie sheets with baking paper. <note-ref>I streak the tray with a bit of butter to make the paper stay in place.</note-ref>');
	m.add('Use a mixer or handheld beater to cream the butter, vanilla extract and sugar on high for 3 minutes, until light and fluffy.');
	m.add('Add the eggs, sour cream, cocoa powder and red food colour and mix until combined.');
	m.add('Add the flour and baking powder and mix until just combined.');
	m.add('Drop heaped tablespoons of batter onto the baking tray, spacing them out around 2.5cm apart and from the edge of the tray. Bake for 8 - 10 minutes until the top springs back when touched.');
	m.add('Allow to cool for 5 minutes on the tray before transferring to a wire rack.');
	m.add('Beat the frosting ingredients together on high for 5 minutes until fluffy and smooth.');
	m.add('Top the cookies with the frosting and red sprinkles, if using.');

n = new notes();
	n.add('Because the frosting has cream cheese and butter in it, I store these in an airtight container in the fridge. But they must be brought back to room temperature before serving!');

n = new nutrition();
	n.serve = '1 Cookie';
	n.energy.cals = 206;
	n.fat.g = 9.8;
	n.sfat.g = 6;
	n.chol.mg = 39;
	n.Na.mg = 72;
	n.K.mg = 62;
	n.carbs.g = 28.2;
	n.sugar.g = 19.5;
	n.protein.g = 2.2;
	n.vitA.IU = 300;
	n.Ca.mg = 20;
	n.Fe.mg = 0.7;
n.show();


