const recipeData = {"title":"Salted Caramel Brownies","version":"2.4.0","type":"Dessert","meal":["Dessert"],"style":["Western"],"diet":["Vegetarian"],"hero":["Chocolate"],"keyword":["Fast"]}

//Version 2.4.0






h = new header(`Salted Caramel Brownies`);
	h.add(`How do you make a fudge-y brownie even better? Stuff it with salted caramel!`);

new info('Style');

new info('Prep Time','20 min');

new info('Cook Time','30 min');

new serving('Yield', 16, 'Brownies');

new info('Derivative',`RecipeTin Eats`);

i = new ingredient('Brownies:');
	i.add(200, 'g unsalted butter');
	i.add(200, 'g dark / semi sweet chocolate chips','Note 1');
	i.add(220, 'g brown sugar');
	i.add(3, ' eggs','lightly whisked');
	i.add(1, ' tsp vanilla extract');
	i.add(75, 'g plain flour');
	i.add(20, 'g cocoa powder');
	i.add(0.125, ' tsp salt');

i = new ingredient('Salted Caramel:');
	i.add(395, 'g sweetened condensed milk');
	i.add(2, ' tbsp golden / maple syrup','Note 2');
	i.add(60, 'g unsalted butter');
	i.add(1, ' tsp salt');

m = new method();
	m.add(`Preheat the oven to 180&deg;C. Butter and line a 20cm square tin with baking paper.`);

m = new method('Salted Caramel:');
	m.add(`Place the ingredients in a small saucepan over medium-high heat. Stir occasionally for the first 1 minute. When heated, <note-ref>visible whisps of steam,</note-ref> whisk constantly <note-ref>, not vigorously,</note-ref> for 7 minutes, ensuring the base doesn't catch <note-ref>, note 3</note-ref>. It should be a pale golden colour.`, 2);
	m.add(`Remove from heat and whisk for 30 seconds. Cover, set aside and keep warm.`);

m = new method('Brownies:');
	m.add(`Place the chocolate and butter in a bowl. Heat until melted and smooth`, 4);
	m.add(`Add the sugar, eggs and vanilla to the mixture and mix well to combine.`);
	m.add(`Sift in the flour, cocoa powder and salt. Mix until smooth and combined.`);
	m.add(`Measure out &frac12; cup of batter and set aside. Pour the remaining batter into the prepared tin.`);
	m.add(`Pour the salted caramel over the batter, getting as much coverage as you can. <note-ref>You can't easily spread the caramel once poured. If the caramel has cooled and is no longer pourable, reheat for 1 minute until runny again.</note-ref>`);
	m.add(`Dollop the reserved batter randomly over the salted caramel. Use a knife or skewer to spread the batter over the caramel in swirling patterns.`);
	m.add(`Place in the oven and bake for 30 minutes. <note ref>makes very gooey brownies. 35 minutes makes the brownies moist, but not so gooey.</note-ref>`);
	m.add(`Leave to cool in the pan for 10 minutes. Use surplus paper overhang to lift out onto a cooling rack and let cool for a further 20 minutes before slicing.`);

n = new notes();
	n.add(`It is important to use baking chocolate rather than eating chocolate.`);
	n.add(`Golden / maple syrup is mainly used for colour in this recipe, so it can be left out.`);
	n.add(`The condensed milk has a tendency to catch on the bottom of the saucepan which will result in golden bits distributed throughout. Don't despair if this happens, you will barely notice it once baked. But you do need to whisk consistently to ensure you don't end up with a sticky, burnt mess in the saucepan.`);

n = new nutrition();
	n.serve = '79g';
	n.energy.cals = 293;
	n.carbs.g = 33;
	n.protein.g = 4;
	n.fat.g = 17;
	n.sfat.g = 10;
	n.chol.mg = 76;
	n.Na.mg = 214;
	n.K.mg = 154;
	n.fibre.g = 1;
	n.sugar.g = 30;
	n.vitA.IU = 533;
	n.vitC.mg = 1;
	n.Ca.mg = 95;
	n.Fe.mg = 1;
	n.show();


