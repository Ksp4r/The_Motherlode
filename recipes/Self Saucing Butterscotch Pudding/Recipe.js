const recipeData = {"title":"Self Saucing Butterscotch Pudding","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Self Saucing Butterscotch Pudding`);
	h.add(`One batter magically transforms into a warm butterscotch pudding with PLENTY of butterscotch sauce bubbling underneath! This pudding has terrific butterscotch flavour from the dark brown sugar as well as the golden syrup.`);

new info('Style');

new info('Prep Time', '15 min');

new info('Cook Time','40 min');

new serving('Yield', 6, 'Serves');

new info('Derivative',`RecipeTin Eats`);

i = new ingredient();
	i.add(50, 'g dark brown sugar','note 1');
	i.add(185, 'g plain flour');
	i.add(2.5, ' tsp baking powder');
	i.add(100, 'g unsalted butter','melted');
	i.add(1, ' egg');
	i.add(125, 'ml milk', 'full or low fat');
	i.add(4, ' tbsp golden syrup', 'note 2');
i = new ingredient('Butterscotch Sauce:');
	i.add(150, 'g dark brown sugar','note 2');
	i.add(2, ' tbsp corn starch');
	i.add(500, 'ml boiling water');
i = new ingredient('To Serve:');
	i.add('Vanilla ice cream');

{let m = new method();
	m.add(`Preheat the oven to 180&deg;C. Grease a baking dish with butter.`);
m = new method('Butterscotch Sauce:');
	m.add(`Whisk together the sugar and corn starch in a bowl and set aside.`, 2);
m = new method('Pudding Batter:');
	m.add(`Place the sugar, flour and baking powder in a bowl ans whisk to combine. Add the butter, egg, milk and golden syrup and whisk until mostly lump free.`);
	m.add(`Scrape into the baking dish, smooth the surface and sprinkle the butterscotch sauce all over.`);
	m.add(`Pour boiling water, over the back of a dessert spoon, held as close to the batter as possible, over the batter surface.`);
	m.add(`Transfer to the oven and bake for 40 minutes or until a skewer inserted into the cake comes out clean.`);
	m.add(`Cut through the pussing to reveal the butterscotch sauce underneath. Scoop into a bowl, douce with butterscotch sauce and top with ice cream.`);

n = new notes();
	n.add(`Dark brown sugar gives the pudding and sauce a better butterscotch flavour than regular brown sugar.`);
	n.add(`Most of the caramel flavour in this dish comes from the dark brown sugar, and butterscotch sauce, so substituting the golden syrup with dark corn syrup or honey will be fine.`);
	n.add(`Best eaten fresh, because the sauce gets absorbed by the sponge. For storage, remove the sponge from the sauce ASAP, then store the sponge and sauce separately.`);

n = new nutrition();
	n.energy.cals = 449;
	n.carbs.g = 73;
	n.protein.g = 5;
	n.fat.g = 16;
	n.sfat.g = 10;
	n.chol.mg = 67;
	n.Na.mg = 29;
	n.K.mg = 285;
	n.fibre.g = 1;
	n.sugar.g = 46;
	n.vitA.IU = 526;
	n.Ca.mg = 132;
	n.Fe.mg = 2;
	n.show();


