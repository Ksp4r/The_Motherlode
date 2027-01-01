const recipeData = {"title":"Ratatouille","version":"2.4.0","type":"Side","meal":["Side","Main"],"style":["French"],"diet":["Vegetarian","Vegan","Lactose Free","Nut Free","Gluten Free"],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Ratatouille`);
	h.add('Ratatouille is a French vegetable stew that at first glance seems like a humble dish – because it is. Made well though, it’s a summery stunner bursting with the sunny tastes of the Mediterranean! The key to flavour-packed ratatouille is to sauté each vegetable separately before braising everything together. Ratatouille can comfortably star as a vegetarian main, otherwise it makes a perfect vegetable side.');

i = new info('Style');

i = new info('Prep Time','45 min');

i = new info('Cook Time','45 min');

i = new serving('Yield', 8, 'Serves');;
	i.add(4, ' as main');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(450, 'g tomato','chopped, note 1');
	i.add(6, ' tbsp extra virgin olive oil');
	i.add(400, 'g brown onion','cubed 1cm');
	i.add(200, 'g red capsicum','cubed 2cm');
	i.add(200, 'g yellow capsicum','cubed 2cm');
	i.add(400, 'g zucchini','cubed 1.5cm');
	i.add(2, ' cloves garlic','finely chopped');
	i.add(1, ' tsp fresh thyme leaves','chopped, note 2');
	i.add(0.75, ' tsp cooking salt');
	i.add(0.25, ' tsp black pepper');
	i.add(20, ' black olives','halved and pitted');
	
i = new ingredient('Eggplant:');
	i.add(450, 'g eggplant','skin on, cubed 2cm');
	i.add(0.5, ' tsp cooking salt');

i = new ingredient('Finishing:');
	i.add(1, ' tbsp fresh basil','finely chopped, extra to garnish, note 2');
	i.add('Extra virgin olive oil','to drizzle');

m = new method();
	m.add('Place eggplant in a colander set over a bowl. Sprinkle with salt, toss with hands. Leave for 30 minutes to sweat. <note-ref>No need to wipe off water that beads on surface.</note-ref>');
	m.add('Place tomato in a blender, food processor or other appliance of choice. Blitz until smooth. <note-ref>No need to do this if using passata or crushed tomato.</note-ref>');
	m.add('Heat 2 tbsp oil in a large skillet over medium high heat. Add eggplant and cook for 4 to 5 minutes, stirring regularly, until it’s golden on the surface but still somewhat firm and raw inside. Transfer to a large pot.');
	m.add('In the same skillet, add another 1 tbsp olive oil. Add onion and garlic with a pinch of the salt. Cook for 3 minutes until onion is soft with a hint of golden on the edges. Add to pot holding eggplant.');
	m.add('Add another 1 tbsp of olive oil and cook the capsicum with a pinch of salt for 3 minutes. <note-ref>It should still be firm inside. You won’t get much colour on the capsicum, this is OK.</note-ref> Add to pot.');
	m.add('Add another 1 tbsp olive oil and cook the zucchini with a pinch of salt for 3 minutes. Make sure it stays firm. <note-ref>Raw inside. Like the capsicum, it won’t go golden.</note-ref> Add to pot.');
	m.add('Place the pot over medium-high heat. Add tomato, thyme, olives, remaining salt and all the pepper, and mix. Once the mixture is hot, reduce heat to a low simmer.');
	m.add('Cook for 20 – 25 minutes uncovered, stirring every now and then, until all the vegetables are cooked through and the liquid has reduced. <note-ref>The mixture should be thick enough so you can pile it on a plate, but still very moist and juicy.</note-ref>');
	m.add('Taste and add more salt if needed. <note-ref>Vegetables can taste bland if not enough salt is added.</note-ref> Stir through basil then serve immediately, drizzled with extra virgin olive oil and a sprinkle of extra basil on top. Serve as a main with crusty bread, or as a side dish.');

n = new notes();
	n.add(' It seems on-theme to use fresh tomatoes for the sauce in a dish like Ratatouille! But you can absolutely use canned crushed tomato (1 x 400g can) or tomato passata (2 cups). Please use a good quality one – cheap is usually sour and flavourless! I like Mutti brand best, personally.');
	n.add('<strong>Other herb options:</strong> &frac12; tsp dried thyme, oregano or mixed herbs. Parsley, for finishing.');
	n.add('Salting the eggplants prior to cooking softens the flesh so it cooks faster and absorbs less oil. Contrary to popular belief, it does not draw out the bitterness because modern eggplants have already had any bitterness bred out of them!');
	n.add('While the vegetables I chose are most traditional, don’t feel limited to these. Anything that can be sautéed and works with the other vegetables will work a treat. Think mushrooms, fennel, celery, summer squash. I wouldn’t hesitate to throw in a handful of wiltable greens either (like kale, spinach etc).');

n = new nutrition();
	n.energy.cals = 158;
	n.protein.g = 2;
	n.fat.g = 12;
	n.sfat.g = 2;
	n.Na.mg = 529;
	n.K.mg = 465;
	n.fibre.g = 4;
	n.sugar.g = 7;
	n.vitA.IU = 1491;
	n.vitC.mg = 57;
	n.Ca.mg = 34;
	n.Fe.mg = 1;
n.show();


