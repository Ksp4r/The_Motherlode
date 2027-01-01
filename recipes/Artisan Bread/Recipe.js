const recipeData = {"title":"Artisan Bread","version":"2.3.1","type":"Side","meal":["Side","Loaf"],"style":[],"diet":["Vegetarian","Vegan","Lactose Free","Nut Free"],"hero":[],"keyword":[]}

//Version 2.3.1






h = new header(`Artisan Bread`,`Side`);
	h.add('This super crusty homemade bread recipe is going to blow your mind! The world’s easiest yeast bread that’s just like the very best artisan bread you pay top dollar for, with an incredible crispy, chewy crust, and big fat holes like sourdough. Recipe is forgiving so don’t fret if things don’t go perfectly, it will be salvageable.');

i = new info('Prep Time', '5 min');

i = new info('Cook Time','40 min');

i = new serving('Yield', 10, 'Slices');

i = new info('Derivativea','RecipeTin Eats');

i = new ingredient();
	i.add(450, 'g bread flour','or plain flour, note 1');
	i.add(2, ' tsp instant yeast','note 2');
	i.add(2, ' tsp cooking salt','NOT table salt, note 3');
	i.add(375, 'ml  water','~55&deg;C, note 4');
	i.add(1.5, ' tbsp flour','for dusting');

m = new method('Prepare Dough:');
	m.add('Mix the flour, yeast and salt in a large bowl. Add water, then use the handle of a wooden spoon to mix until all the flour is incorporated. <note-ref>Dough will be too wet and sloppy to knead, but not runny like cake batter. Adjust with more water or flour if needed for right consistency. See note 5.</note-ref>');
	m.add('Cover with cling wrap or a plate and leave on the counter for 2 - 3 hours until it doubles in volume. <note-ref>It will be wobbly like jelly and the top will be bubbly. If after 1 hour it doesn’t seem to be rising, move it to a warmer location. See note 6.</note-ref>');
	
m = new method('Develop Flavour: ','(optional)');
	m.add('At this stage you can either bake immediately or, to develop the flavour of the dough, refridgerate for up to 3 days. <note-ref>See note 7.</note-ref>');

m = new method('Bake:');
	m.add('Put a casserole dish in the oven with the lid on. <note-ref>26cm or larger.</note-ref> Preheat the oven to 230&deg;C for 30 minutes before baking. <note-ref>See note 8.</note-ref>');
	m.add('Sprinkle a work surface with 1 tbsp flour, scrape the dough out of the bowl and sprinkle the remaining flour on top.');
	m.add('Using a dough scraper or spatula, fold the sides inward, <note-ref>about 6 folds,</note-ref> to roughly form a round shape. <note-ref>Don’t be too meticulous here, your’e about to deform it. It’s more about deflating the bubbles in the dough and forming a shape you can move.</note-ref>');
	m.add('Slide a large piece of baking paper next to the dough, then flip the dough upside down onto the paper. Slide it towards the middle and reshape it into a roughly rounded shape. <note-ref>Again, don’t be too meticulous.</note-ref>');
	m.add('Remove the casserole from the oven and use the paper to place the dough inside. Cover with the lid and bake for 30 minutes, thenbake for 12 minutes uncovered until golden amd crispy.');
	m.add('Let cool on rack for 10 minutes before slicing.');

n = new notes();
	n.add('Bread flour will give the crumb a more chewy, fluffy texture like bakery Artisan bread because it has higher protein, and bread stays fresher for longer. Plain flour still works 100% perfectly, texture is just not quite the same.');
		n.write('');
	n.add('Use yeast labelled “instant” or “rapid rise”. If you can only find normal yeast (can be labelled “active dry yeast”) then dissolve yeast in water first (no need to let it foam), then immediately add flour and salt and mix. Proceed with recipe as written.');
	n.add('Reduce salt to 1&frac14; tsp if using table salt otherwise it will be too salty.');
	n.add('If the water’s so scorching hot you wouldn’t bathe in it, it will kill the yeast. If it’s a lovely temp you could sit in for hours in a bubble bath, it’s the perfect temp.');
	n.add('Dough consistency can be affected by factors like different brands of flour or humidity. If the dough is too dry, add touch of water. Too wet, add a touch of flour.');
	n.add('Dough rising time will vary depending on room temperature, humidity, flour you use etc. It’s fine if it rises faster or slower – you just need to achieve the double volume, bubbly surface and wobbly consistency. I told you – this recipe is forgiving!');
		n.write('If it’s coldish in your kitchen (22&deg;C or less) OR it’s just not rising at 1 hour, then tuck the bowl somewhere warmer. Yeast loves warmth!');
		n.write('Simple method I use: in a sink with warm (not hot) water, with ramekin to elevate bowl above water level. Or run dryer for a few minutes then place bowl in there. Do not put bowl in direct sunlight indoors, that’s too hot. But in shade near sunlight is good!');
		n.write('If dough rises faster than 2 hours, then put bowl in fridge to stop the rise while you preheat the oven. On super hot summer days, it can rise in 45 minutes!');
	n.add('To make ahead / Develop the Flavour:');
		n.sub('Rise dough per recipe, then leave in the bowl and refrigerate up to 3 days. Flavour gets better with time. Dough will stay bubbly for a day or two, then will deflate – that’s fine.');
		n.sub('Shape into round and place on paper per recipe, leave for 45 – 60 minutes to take the chill out of it, then bake per recipe. Cold dough won’t rise as well.');
		n.write('The fridge slows down the yeast rising and gives the enzymes time to transform starch into sugar, creating a more flavourful bread.');
	n.add('If baking immediately, start preheating oven when you can see dough is rising (at 1.5 hours) or if you refrigerated, while dough is resting to take chill out of it. It’s also fine to shape the dough into a round, place it on parchment paper and leave for 30 minutes while oven preheats. I told you this is a flexible recipe!');
		n.write('The casserole dish creates a steamer effect, a home version of professional steamer ovens used by bakeries to make bread.');
		n.write('Pot size does not matter as long as it’s about 26cm or larger, as the pot does not shape the bread, it’s to act as a steamer. Just need one large enough to give bread steaming space.');
		n.write('A Heavy roasting pan with high lid should also work – preheat per recipe. Bread is about 8 - 10cm tall.');
	n.add('Cooked bread is great fresh for 2 days, then after that, better warmed or toasted. Keep in an airtight container or ziplock bag. This stays more fresh than usual homemade bread, especially if you use bread flour. Cooked bread can be frozen for up to 3 months.');

n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 155;
	n.carbs.g = 32;
	n.protein.g = 5;
	n.fat.g = 1;
	n.sfat.g = 1;
	n.Na.mg = 469;
	n.K.mg = 65;
	n.fibre.g = 2;
	n.sugar.g = 1;
	n.Ca.mg = 7;
	n.Fe.mg = 2;
n.show();


