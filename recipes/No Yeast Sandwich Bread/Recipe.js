const recipeData = {"title":"No Yeast Sandwich Bread","version":"2.3.1","type":"Side","meal":["Side","Loaf"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":[],"keyword":["Simple","Fast"]}

//Version 2.3.1






h = new header(`No Yeast Sandwich Bread`,`Side`);
	h.add('This is a bread loaf made without yeast or any other non-standard pantry ingredients. It’s as close as you will get to real bread made with yeast! It has a proper crumb like real bread and it’s sliceable, rather than being "muffin-like" which many no-yeast breads are. Loosely based on Damper, a traditional Australian bread historically made by swagmen and drovers over campfire, except I’ve brought it into the 21st century! It IS more delicate than yeast breads, but slices far better than the usual "cake like" no yeast breads.');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '50 min');

i = new serving('Yield', 16, 'Slices');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(600, 'g plain flour','note 1');
	i.add(8, ' tsp baking powder','note 2');
	i.add(15, 'g sugar');
	i.add(1.5, ' tsp cooking salt','or 1 tsp table salt, note 3');
	i.add(565, 'ml milk','warm, note 4');
	i.add(65, 'ml oil','vegetable, canola, sunflower, rapeseed, grapeseed or light olive oil');

m = new method();
	m.add('Preheat the oven to 220&deg;C. Grease a 22 x 13cm loaf pan, then line with baking paper. <note-ref>Leave some overhang for lifting out later.</note-ref>');
	m.add('Place flour, baking powder, salt and sugar in a bowl and mix until combined. Make a well in the center, pour in the oil and milk and mix until the flour is fully incorporated. <note-ref>Batter will be thick, but stirrable.</note-ref>');
	m.add('Scrape the batter into the loaf pan using a rubber spatula to scrape the bowl clean and smooth the surface. Bake for 30 minutes.');
	m.add('Remove from the oven and cover in foil, then return to the oven, lower the temperature to 200&deg;C and bake for a further 20 minutes.');
	m.add('Remove from the oven and let cool in the pan for 5 minutes, then lift out and transfer to a cooling rack for 45 minutes to cool completely before slicing. Slices perfectly on Day 2 and beyond.');

n = new notes();
	n.add('Self raising flour is just plain flour pre mixed with baking powder. Can sub the flour in this recipe with self raising flour. If you do this, skip the baking powder (don’t bother subtracting 8 tsp flour, this recipe is flexible enough).');
	n.add('I know 8 tsp sounds like a lot, but this is a big loaf we’re making here, and baking powder doesn’t have the same kick-start rising power as when you use bi-carb soda plus buttermilk, like in Irish Soda Bread. Hence we need more (but actually, 2 tsp baking powder per 1 cup flour is the standard).');
		n.write('Substitute 2 tsp bi-carb soda, but add 1 tsp white vinegar when you add the milk to activate.');
	n.add('Table salt has finer grains than cooking salt so 1 tsp table salt is more salt than 1 tsp cooking salt. So if you only have table salt, reduce to 1 tsp, otherwise your bread will be too salty.');
	n.add('Any milk will do. Low fat, full fat, powder reconstituted, non dairy (I’ve used soy and almond milk, so confident others will work just fine). Also works with WATER but the crumb is not quite as tender.');
	n.add('The mixture is a like a very thick muffin batter rather than a kneadable dough, which is why we can’t freeform it. You could bake it in a 20cm round or square pan, but it might take slightly less time to cook because it’s not as tall.');
		n.write('You can also make muffins, 22 – 25 minutes at 180&deg;C, or until skewer comes out clean.');

n = new nutrition();
	n.serve = '1 slice (1.25cm)';
	n.energy.cals = 146;
	n.carbs.g = 24;
	n.protein.g = 4;
	n.fat.g = 4;
	n.sfat.g = 1;
	n.chol.mg = 1;
	n.Na.mg = 209;
	n.K.mg = 298;
	n.fibre.g = 1;
	n.sugar.g = 2;
	n.vitA.IU = 58;
	n.Ca.mg = 137;
	n.Fe.mg = 1;
n.show();


