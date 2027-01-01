const recipeData = {"title":"Red Velvet Cupcakes","version":"2.4.0","type":"Dessert","meal":["Dessert","Cupcakes"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Red Velvet Cupcakes`);
	h.add(`What’s so special about Red Velvet Cupcakes, anyway? It’s the crumb. True to its name, it’s "velvety" and soft, with a hint of vanilla and chocolate flavour, not to mention the striking vibrant red colour! Frosted with fluffy cream cheese frosting, this is a cupcake that likes to steal the lime light. And we happily let it!`);
	h.add('Adapted from my '+lnk('Red Velvet Cake')+' recipe, a long standing reader favourite!');

i = new info('Prep Time','30 min');

i = new info('Cook Time','20 min');

i = new serving('Yield', 12, 'Cupcakes');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Wet Ingredients:');
	i.add(60, 'g unsalted butter','softened, note 4');
	i.add(115, 'g caster sugar');
	i.add(2, ' large eggs','room temperature, note 5');
	i.add(80, 'ml vegetable oil','or canola');
	i.add(125, 'ml buttermilk','room temperature, note 6');
	i.add(1, ' tsp vanilla extract');
	i.add(0.5, ' tsp white vinegar','note 7');
	i.add(1, ' tbsp red food colouring');

i = new ingredient('Dry Ingredients:');
	i.add(200, 'g cake flour','or plain flour, note 1');
	i.add(5, 'g unsweetened cocoa powder','note 2');
	i.add(6, 'g baking powder','note 3');
	i.add(1, ' pinch salt');

i = new ingredient('Cream Cheese Frosting:');
	i.add(80, 'g unsalted butter','softened, note 4');
	i.add(170, 'g  Philadelphia block cream cheese','softened, note 8');
	i.add(0.5, ' tsp vanilla extract');
	i.add(0.125, ' tsp salt');
	i.add(300, 'g soft icing sugar mixture','sifted, note 9');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Line a 12 hole muffin tray with cupcake liners.');
	m.add('Sift Dry ingredients together into a bowl.');
	m.add('Put the butter in a separate bowl and beat on speed 2 for 1 minute with a stand mixer with a paddle attachment or electric mixer.');
	m.add('Add sugar then beat for a further 2 minutes, until the butter is very pale yellow, almost white.');
	m.add('Add the eggs, one at a time, beating for 30 seconds on speed 1 after each addition.');
	m.add('Add oil, buttermilk, vanilla and red food colouring then beat on Speed 1 until incorporated and the batter is smooth.');
	m.add('Sprinkle the Dry ingredients across the surface and mix on Speed 1 for just 20 seconds. Scrape down sides of the bowl, then mix again for 10 seconds. The batter should now be smooth. <note-ref>A few small lumps is ok. Do not keep beating or it will overwork batter and the cupcakes will not be as soft!</note-ref>');
	m.add('Divide the batter between the 12 cupcake liners. <note-ref>They should fill &frac34; of the way, but it depends on the size of the cupcake liners you use.</note-ref>');
	m.add('Bake for 20 minutes or until a skewer inserted into the centre of the middle cupcake comes out clean. Immediately remove cupcakes onto a wire rack. Cool completely before frosting with cream cheese frosting.');
	
m = new method('Make the Frosting:');
	m.add('Place butter in a bowl and beat for 1 minute until smooth and starts to become paler in colour. <note-ref>Speed 6 on stand mixer, speed 9 for electric beater.</note-ref>');
	m.add('Add cream cheese then beat for a further 1 minute on the same speed until smooth.');
	m.add('Add icing sugar in 4 batches, beating in between until incorporated. <note-ref>Start on speed 1 so you don’t get a dust storm in your face!</note-ref>');
	m.add('Add vanilla and salt, then beat for 2 minutes until fluffy. <note-ref>Speed 6 with stand mixer, speed 9 with electric beater. It should be creamy but still hold its shape in a peak. If it’s too sloppy, place in fridge for 30 minutes, then beat again.</note-ref>');
	m.add('Transfer into piping bag with desired piping tip. Pipe onto cupcakes – makes enough to generously frost 12 cupcakes.');

n = new notes();
	n.add('Cake flour makes the cupcakes a little more tender and “velvety” (true to its name!) and gives it a sweet shaped dome. Plain / all purpose flour works fine too but the crumb is not quite as tender and the dome will have a slight peak shape, which isn’t a big deal if hidden under mound of frosting.');
	n.add('Use unsweetened, ordinary cocoa powder. No need to use the more expensive dutch processed, though it works if that’s all you’ve got.');
	n.add(' Baking powder gives these cupcakes a nicer shaped dome than bi-carb soda (which is what I use for Red Velvet Cake, need stronger leavening agent for larger cake).');
	n.add('Don’t let the butter get too soft. This is a common error with baking recipes that call for butter to be creamed. Target 18°C for the butter – colder than you think! This is soft enough to be whipped, but you should not be left with a thick, shiny slick of grease on your finger when you poke it. If you get greasy fingers, this means the butter is too soft which will make the cupcake greasier than ideal and it will not rise as well. For the frosting, it will make the frosting too soft to pipe properly.');
		n.write('If the butter is >20C/68F, I would chill the butter a bit before using.');
	n.eggs();
	n.add('For baked goods, you get the best result using store bought buttermilk, but '+lnk('Buttermilk','Making Your Own')+' is still quite good (better than just using plain milk)');
	n.add('Vinegar makes the cupcake crumb slightly more tender and “velvety” as well as preserving the red colour.');
	n.add('Use block cream cheese, not the soft spreadable cream cheese that comes in tubs (too soft, frosting gets too sloppy). Australia – no need to leave out until softened, our Philadelphia is soft enough straight out of the fridge.');
	n.add('Australia, soft icing sugar is not to be confused with PURE icing sugar which is used for hard set icing like royal icing. Soft icing sugar is a sugar blend intended for fluffy creamy frostings like this cream cheese on.');

n = new nutrition();
	n.serve = '1 Cupcake';
	n.energy.cals = 392;
	n.carbs.g = 48;
	n.protein.g = 4;
	n.fat.g = 21;
	n.sfat.g = 14;
	n.chol.mg = 68;
	n.Na.mg = 93;
	n.K.mg = 118;
	n.fibre.g = 1;
	n.sugar.g = 37;
	n.vitA.IU = 529;
	n.Ca.mg = 57;
	n.Fe.mg = 1;
n.show();


