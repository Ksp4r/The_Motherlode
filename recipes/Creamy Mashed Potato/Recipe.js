const recipeData = {"title":"Creamy Mashed Potato","version":"2.3.1","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 2.3.1






h = new header(`Creamy Mashed Potato`,`Side`);
	h.add("This is my essential mashed potato recipe I make 362 days of the year*. It's a must-have at holiday gatherings and Sunday Suppers, and it&apos;s the mash you've seen smothered by sauces and gravies in hundreds of recipes on my website! Easy, creamy, buttery, rich but not insanely so (we have Paris Mash for that). Serve with everything. (*The other 3 days of the year I make Paris Mash, KFC Potato and Gravy, and Creamy Cauliflower Mash)");

i = new info('Prep Time', '10 min');

i = new info('Cook Time','20 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(1500, 'g potato','peeled, cubed 2.5cm, note 1');
	i.add(1, ' tbsp salt');
	
i = new ingredient('Flavourings:');
	i.add(50, 'g unsalted butter','chopped');
	i.add(85, 'ml milk','warm preferable');
	i.add(0.5, ' tsp salt');

i = new ingredient('Garnish:');
	i.add('Melted butter');
	i.add('Chives / Parsley','chopped');

m = new method();
	m.add('Add potatoes to a large pot with salt. Add water to come 10cm above the potatoes.');
	m.add('Bring to a boil over high heat, then reduce heat so it’s simmering rapidly. Cook for 15 minutes until potatoes are very soft. <note-ref>Check with a fork, they should fall apart.</note-ref> Drain well and return to the pot. Leave for 1 minute, shaking every now and then to encourage evaporation.');
	m.add('Add desired flavourings then mash well, using milk to loosen if desired. <note-ref>See note 2.</note-ref> Transfer to a serving bowl, make pretty swirls across the top and drizzle over the butter, sprinkle with chives and parsley then serve.');
	
n = new notes();
	n.add('Floury and all rounder potatoes work best. In Australia, the cheap, dirt-brushed potatoes (Sebago) are terrific all rounders.');
	n.add('DO NOT use: a beater, stick blender, food processor or blender. You can pulse with a stand mixer or handheld mixer but be cautious, stop as soon as it’s creamy.');
		n.write('Use a handheld beater / Stand mixer with caution as beating potato activates starch which turns it gluey (it’s horrid!). Beating will make the mash smoother but a more dense creaminess. Will never be 100% smooth - potato will turn to glue first.');
		n.write('The only way to make mash 100% smooth is to push it through a sieve which is how restaurants do it,. It’s special equipment, and it’s a pain in the ass to do!');
	n.add('Make Ahead / Storage:');
		n.sub('<strong>30 minutes or less:</strong> Cover bowl tightly with cling wrap and keep in a warm place (like near the stove), will stay warm for 30 min. Gently stir before serving.');
		n.sub('<strong>Up to 2 hours, over hot water:</strong> Place bowl with mash over a pot of boiling hot water (turn stove on every now and then to keep water hot) or keep about 3cm water gently simmering. Bowl should not touch water.');
		n.sub('<strong>Up to 4 hours, slow cooker warm seeting:</strong> Press baking paper onto potato surface, then cover tightly with foil. Keep in slow cooker on WARM setting (60&deg;C or less).');

n = new nutrition();
	n.energy.cals = 208;
	n.carbs.g = 29;
	n.protein.g = 6;
	n.fat.g = 8;
	n.sfat.g = 5;
	n.chol.mg = 22;
	n.Na.mg = 320;
	n.K.mg = 955;
	n.fibre.g = 6;
	n.sugar.g = 1;
	n.vitA.IU = 259;
	n.vitC.mg = 26;
	n.Ca.mg = 86;
	n.Fe.mg = 7;
n.show();


