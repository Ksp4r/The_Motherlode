const recipeData = {"title":"Orange Gingerbread Swirl Loaf","version":"2.4.0","type":"Dessert","meal":["Dessert","Loaf"],"style":[],"diet":["Vegetarian"],"hero":["Orange"],"keyword":[]}

//Version 2.4.0






h = new header(`Orange Gingerbread Swirl Loaf`,`Dessert`);
	h.add('Gorgeous orange gingerbread loaf swirled with perfectly spiced gingerbread batter and delicious, sweet orange batter. This homemade gingerbread loaf has hints of molasses and orange zest, and is topped with a simple orange glaze for an incredible brunch treat or seasonal snack!');

i = new info('Prep Time','30 min');

i = new info('Cook Time','45 min');

i = new serving('Yield', 12, 'Slices');

i = new info('Derivative','Ambitious Kitchen');

i = new ingredient('Gingerbread Layer:');
i = new ingredient('Wet:');
	i.add(1, ' egg');
	i.add(3, ' tbsp maple syrup');
	i.add(3, ' tbsp blackstrap molasses');
	i.add(1/3, ' cup unsweetened almond milk','or milk of choice');
	i.add(3, ' tbsp butter','melted, sub coconut oil / vegan butter');
	i.add(1, ' tsp vanilla extract');

i = new ingredient('Dry:');
	i.add(1, ' cup whole wheat cake flour','note 1');
	i.add(0.5, ' tsp bicarb soda');
	i.add(0.75, ' tsp cinnamon');
	i.add(0.75, ' tsp ground ginger');
	i.add(0.25, ' tsp ground allspice');
	i.add(0.125, ' tsp salt');

i = new ingredient('Orange Layer:');
i = new ingredient('Wet:');
	i.add(1, ' egg');
	i.add(0.5, ' cup orange juice');
	i.add(1, ' orange','zested');
	i.add(0.25, ' cup maple syrup','sub honey');
	i.add(3, ' tbsp butter','melted, sub coconut oil');
	i.add(1, ' tsp vanilla extract');
	i.add(0.25, ' tsp almond extract');

i = new ingredient('Dry:');
	i.add(1, ' cup whole wheat cake flour','note 1');
	i.add(0.5, ' tsp bicarb soda');
	i.add(0.125, ' tsp salt');

i = new ingredient('Glaze:');
	i.add(0.5, ' cup icing sugar');
	i.add(1, ' tbsp orange juice','extra as needed');
	i.add(1, ' tsp orange zest');

m = new method('');
m.add('Preheat oven to 175&deg;C. Line an 21 x 11cm loaf pan with baking paper and spray the inside with nonstick cooking spray.');

m = new method('Make the Gingerbread Batter:');
	m.add('In a large bowl, whisk together the wet ingredients until well combined. Add in the dry ingredients and mix until just combined.');

m = new method('Make the Orange Batter:');
	m.add('In a large bowl, whisk together the egg, orange juice, orange zest, pure maple syrup, melted butter, vanilla extract, and almond extract until smooth and well combined. Add in your dry ingredients: whole wheat pastry flour, baking soda and salt. Mix until just combined.');

m = new method('Assemble & Bake:');
	m.add('Spoon half of the gingerbread batter into prepared loaf pan, then top with half of the orange batter. Repeat with remaining gingerbread batter and orange batter. Swirl the batters together with a butter knife just a few times. <note-ref>Do not overdo this or the batters will start to come together and look crazy.</note-ref> Bake for 45-60 minutes until a tester comes out clean or with just a few crumbs attached. ');
	m.add('Once done baking, remove from pan and place on a wire rack to finish cooling completely.');

m = new method('Glaze:');
	m.add('Mix together the glaze ingredients until smooth. You may need to add in more orange juice to thin out the glaze. <note-ref>Remember we want it to be a thicker glaze, like an icing.<note-ref> Pour or drizzle over the top of the loaf and spread towards the sides, if necessary.');

n = new notes();
	n.add('This bread uses whole wheat cake flour, which gives it the best fluffy texture. Instead, you can use plain flour, but I would suggest reducing the butter to 2 tablespoons in each batter.');
	n.add('You’ll need maple syrup for both layers, and blackstrap molasses for the gingerbread layer to sweeten the whole loaf. If you want that rich, deliciously spiced gingerbread flavor, you must not skip the molasses! <note-ref>Not only does molasses provide a delicious sweetness, but 1 tablespoon of it has 20% of your daily iron needs.</note-ref>');
	n.add('Make sure you alternative the batter on top of each other. I like to add half of each batter, then repeat. Once you have all of the batter in the pan, use a butter knife or wooden skewer and swirl just 3-4 total times in an S-shape or in a figure-8 pattern. Try not to over-swirl or the batter will start to blend together and become one color.');
	n.add('This bread can easily be made into muffins! Simply divide the batter between 12 greased muffin liners and bake them for 20-25 minutes until a tester comes out clean.');
	n.add('This orange gingerbread bread freezes well! Simply wrap in plastic, then tightly in foil and finally place in a reusable container or freezer-friendly bag for up to 3 months. Thaw at room temperature once you are ready to enjoy. You can also feel free to freeze individual slices for a quick on-the-go treat.');

n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 197;
	n.protein.g = 3.2;
	n.fat.g = 6.2;
	n.sfat.g = 3.4;
	n.carbs.g = 32.8;
	n.sugar.g = 13.9;
	n.fibre.g = 2.8;
n.show();



