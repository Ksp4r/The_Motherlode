const recipeData = {"title":"No Knead Cinnamon Rolls","version":"2.3.1","type":"Dessert","meal":["Dessert","Snack"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Cinnamon"],"keyword":[]}

//Version 2.3.1






h = new header(`No Knead Cinnamon Rolls`,`Dessert`);
	h.add('Soft, fluffy cinnamon rolls made from scratch with a dump-and-mix dough that requires no kneading! Frosted with a sticky cream cheese glaze, these are sweet but nowhere near as sickly sweet as store bought ones. This recipe is quite forgiving - see notes. Instructions are long because I’m providing helpful hints but this recipe is actually quite straight forward! Recipe video below.');

i = new info('Prep Time','20 min');

i = new info('Cook Time','20 min');

i = new serving('Yield', 12, 'Rolls');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('For the Dough:');
	i.add(9, 'g dry yeast','note 1');
	i.add(70, 'g caster sugar','or white sugar');
	i.add(125, 'ml warm water','note 2');
	i.add(600, 'g plain flour','note 3');
	i.add(0.5, ' tsp salt');
	i.add(250, 'ml milk','lukewarm, note 2');
	i.add(50, 'g unsalted butter','melted and slightly cooled');
	i.add(2, ' large eggs','beaten');

i = new ingredient('Extra Flour:');
	i.add(35, 'g plain flour','extra as needed');

i = new ingredient('For the Rolls:');
	i.add(90, 'g unsalted butter','melted');
	i.add(220, 'g brown sugar');
	i.add(2, ' tbsp ground cinnamon');

i = new ingredient('Cream Cheese Glaze:');
	i.add(90, 'g cream cheese','softened');
	i.add(50, 'g unsalted butter','softened');
	i.add(1, ' tsp vanilla extract');
	i.add(150, 'g soft icing sugar');
	i.add(3, ' tbsp milk','or water');

m = new method('Prepare the Dough:');
	m.add('Place the yeast and 2 tsp of sugar in a medium bowl. Pour in the water and leave for 5 minutes until frothy.');
	m.add('In a separate bowl, place flour, remaining sugar and salt and mix to combine.');
	m.add('Make a well in the center and pour in the milk, butter, eggs and yeast liquid. <note-ref>Including all the froth.</note-ref>');
	m.add('Mix with a wooden spoon until combined. <note-ref>Mixture will be like sticky muffin batter, not kneadable.</note-ref>');
	m.add('Cover with cling wrap and place in a warm place <note-ref>(25&deg;C)</note-ref> to rise for 1&frac14; - 1&frac12; hours or until almost tripled in volume. <note-ref>See note 4. Dough surface should be bubbly.</note-ref>');
	
m = new method('Make the Buns:');
	m.add('Line a 31.5 x 23.5cm tray with baking paper, <note-ref>allowing some overhang.</note-ref> Mix the cinnamon and sugar in a bowl. Uncover the dough and mix with a spoon to deflate.');
	m.add('Sprinkle half the extra flour on a work surface, pour the dough over and cover with the remaining flour. Use your hands to incorporate the flour into the dough. <note-ref>It may not absorb it all, the dough will stop absorbing flour when it’s soft, pliable and no longer sticky.</note-ref> Sprinkle more flour on the work surface, if necessary.');
	m.add('Shape the dough into a log, then roll out into a 28 x 48cm rectangle. Pour over the butter and brush all over, then sprinkle with cinnamon sugar. ');
	m.add('Roll up firmly, then shape into an even log. Cut into 12 x 4cm pieces and place on the prepared tray.');
	m.add('Cover with a tea towel and leave in a warm place for 40 minutes until almost doubled.');

m = new method('Bake & Glaze:');
	m.add('Preheat the oven to 180&deg;C and bake on the middle shelf for 20 minutes, rotating the tray at 16 minutes. <note-ref>Buns are ready when the middle rolls are golden and the outer rolls are deep golden on the edges. The middle rolls should sound hollow when tapped.</note-ref> Prepare the glaze while baking.');
	m.add('Place the butter, cream cheese and vanilla in a bowl and beat for 10 - 15 seconds until smooth. Add the icing sugar and beat to incorporate. <note-ref>Add enough milk to reach a consistency that can be spooned over the buns and will drip slightly.</note-ref>');
	m.add('Use the paper overhang to lift the rolls onto a cooling rack, <note-ref>See note 5,</note-ref> let cool for 1 hour, <note-ref>buns will still be warm,</note-ref> then use a spoon to frost with glaze and serve warm.');

n = new notes();
	n.add('I use Lowan Dried Instant Yeast (red tube, sold at Woolies/Coles baking aisle) which technically doesn’t need to be frothed before using but there’s no harm in doing it, and I do it out of habit, also because then the same steps apply to any dried yeast.');
		n.write('If your yeast doesn’t go frothy, sorry to say it’s not active so your buns won’t rise. To use fresh yeast (comes in a block that crumbles, not powder like dry yeast), use 27g. You don’t actually need to dissolve it in liquid like I do with the dry, but there’s no harm in doing it and so for the sake of consistency, crumble it in and let stand until it foams up, same as using dry yeast.');
	n.add('Scalding hot milk and hot water kills the yeast. I heat milk for 45 seconds on high in the microwave, and use warm tap water. The test is this: stick your finger in. If it was a bath, would it be pleasant? Good. It’s not too hot or too cold!');
	n.add('Do NOT use bread flour! Bread flour makes buns slightly more fluffier and tender, but the addition of the butter slather weighs down the dough (which is more delicate than kneaded dough) and causes the rolls in the centre not to cook through. So this recipe requires a sturdier dough, meaning normal plain flour. Bread flour and cake flour do not work - I tried many times!');
	n.add('This is what I do all year round - use the dryer - try it! Run the (empty) dryer for 1 - 2 minutes, then place the bowl inside. If you do that, the dough will rise in 1&frac12; hours. Even if it’s snowing outside!');
	n.add('Hot fresh bread needs to be cooled otherwise it can seem a bit "doughy". This is even more important for this no knead dough, especially with the addition of the cinnamon butter glaze. I found that when glazed hot, and if not cooled on a rack, there were patches in the centre that were doughy.');
		n.write('Remove any residual flour spots on the buns by brushing them with melted butter.');
	n.add('To make ahead, follow the recipe up to rolling and cover with cling wrap. Then refrigerate for 4 - 24 hours (this is the 2<sup>nd</sup> rise) and take them out 30 minutes before baking!');
	n.add('All homemade bread - even kneaded - is best served on the day. Things made using this No-Knead version doesn’t keep as well as the kneaded version - dries out a bit faster. For these buns, reheating is key! 12 seconds in the microwave is all you need!');
	n.add('To double the recipe, make double the batter in one large bowl, then divide the batter into 2 bowls for the first rise (if double the dough is in one giant bowl, it may struggle to rise). Proceed with recipe and place rolls on a large tray or 2 trays, and bake them all on the same shelf in the oven.');
	n.add('Try adding &frac34; cup of nuts (chopped pecans, walnuts are especially great), raisins and/or crumbled bacon!');


