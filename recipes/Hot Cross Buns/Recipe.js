const recipeData = {"title":"Hot Cross Buns","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Hot Cross Buns`,`Dessert`,`Fluffy, perfectly spiced homemade Hot Cross Buns! Watch video to see the dough before and after kneading, and how I roll the balls to get nice smooth golden tops.`);

i = new info('Prep Time', '25 min');

i = new info('Cook Time', '20 min');

i = new info('Rising Time', '2 hrs');

i = new serving('Yield', 12, ' buns');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
	i.add(9, 'g instant / rapid rise yeast<note-ref>, 3 tsp, note 1</note-ref>');
	i.add(110, 'g caster sugar');
	i.add(1.5, ' cups milk<note-ref>, warm, note 2</note-ref>');
	i.add(640, 'g bread flour<note-ref>, sub plain flour, 35g extra, note 3</note-ref>');
	i.add(2, ' tsp cinnamon');
	i.add(2, ' tsp allspice<note-ref>, sub mixed spice, note 4</note-ref>');
	i.add(0.5, ' tsp salt');
	i.add(210, 'g sultanas<note-ref>, note 4</note-ref>');
	i.add(2, ' oranges','zested, note 4');
	i.add(50, 'g unsalted butter<note-ref>, melted and cooled</note-ref>');
	i.add(1, ' egg<note-ref>, room temperature</note-ref>');
i = new ingredient('Crosses:');
	i.add(75, 'g flour<note-ref>, any white flour</note-ref>');
	i.add(5, ' tbsp water');
i = new ingredient('Glaze:');
	i.add(1, ' tbsp apricot jam<note-ref>, note 7</note-ref>');
	i.add(2, ' tsp water');


m = new method('');
	m.add('Place flour, yeast, sugar, all spice, cinnamon, and salt in a large bowl. Briefly mix with stand mixer fitted with a dough hook. Add butter, milk, egg, sultanas and zest. Mix for 5 minutes until a smooth elastic dough forms. <note-ref>Start on speed 2 then once the ingredients are combined, increase to speed 4.</note-ref> ');
	m.add('After 1 minute add extra flour if required, just enough so dough comes away from side of bowl when mixing and doesn’t stick terribly to your fingers. <note-ref>Note 5.</note-ref> Alternatively, dust a work surface with flour and knead by hand for 10 minutes. <note-ref>Dough is kneaded enough when it’s smooth and does not break when stretched.</note-ref>');
	m.add('Leave dough in the bowl, cover with cling wrap and place in a warm, wind free place to rise until doubled in size. <note-ref>This will take anywhere between 30 minutes to 1&frac12; hours, depending on how warm it is. See Note 6.</note-ref>');

m = new method('Forming Balls:');
	m.add('Line a 31.5 x 23.5cm tray with baking paper with overhang. Remove cling wrap and punch dough to deflate.');
	m.add('Dust work surface with flour, place dough on work surface, shape into a log - this will deflate the air. Cut into 12 equal pieces.');
	m.add('Take one piece and press down with palm, then use your fingers to gather into a ball, then roll the dough briefly to form a ball. <note-ref>This stretches the dough on one side and that’s how I get a nice smooth surface.</note-ref> ');
	m.add('Place the ball with the smooth side up on the tray. Repeat with remaining dough. Line them up 3 x 4. Spray a piece of cling wrap lightly with oil, then loosely place over the tray.');
	m.add('Return tray to warm place and leave for 30-45 minutes, until the dough has risen by about 75% <note-ref>(less than double in size)</note-ref>. ');
	m.add('Partway through, preheat oven to 180&deg;C <note-ref>(all oven types)</note-ref>.');
m = new method('Crosses:');
	m.add('Mix flour and water until a thick runny paste forms.');
	m.add('Spoon into a round 3 mm piping bag or small ziplock bag then snip corner.');
	m.add('Remove the cling wrap and pipe crosses onto the buns. Go slow so it hugs the curves.');
m = new method('Glaze & Bake:');
	m.add('Bake for 22 minutes, or until the surface is a deep golden brown. The surface colour is the best test for this recipe.');
	m.add('Meanwhile, place jam and water in a bowl, microwave for 30 seconds. Mix to combine.');
	m.add('Remove buns from oven. Use overhang to lift buns onto a cooling rack. Brush with jam mixture while warm. Allow to cool to warm before serving.');

n = new notes();
n.add('Use any yeast labelled instant or rapid rise yeast. I use Lowan Dried Instant Yeast (red tube, sold at Woolies/Coles baking aisle).<br/><strong>Yeast Check:</strong> To ensure your yeast is still active (unless you just bought/opened a fresh bottle) mix 1 teaspoon yeast with &frac12; tsp white sugar and &frac14; cup warm water (40&deg;C). Leave 10 minutes. Foamy and creamy, smells yeasty = yeast is good. No foam = dead. Time to get another!<br/>');
n.add('<strong>Normal yeast / active dry yeast:</strong> Same ingredients, but start as follows:');
	n.sub('Mix yeast, 2 tsp of the sugar and all the warm milk in the bowl, then leave 5 - 10 minutes until surface gets foamy');
	n.sub('Add all the other ingredients (including remaining sugar minus the 2 tsp used above), then mix/knead per recipe; and');
	n.sub('proceed with recipe as written.');
n.add('<strong>Fresh yeast (comes in a block that crumbles, not powder like dry yeast):</strong> Use 27g.');
	n.sub('Crumble it into the milk and let stand until it foams up, same as using active dry yeast per above.');
n.add('Scalding hot milk kills the yeast. I heat it for 45 seconds on high in the microwave. The test is this: stick your finger in. If it was a bath, would it be pleasant? Good. It’s not too hot or too cold!');
n.add('Breads are also fluffier and more tender if made with bread flour rather than normal flour. However, this recipe works great with normal white flour too.<br/>Flour quantity differs all year round, and with different flour brands. Start with 4&frac14; cups to be safe <note-ref>(better to start sticky and add more flour as required)</note-ref>, expect to add an extra &frac14; cup. ');
n.add('DO NOT add too much flour! Results in dry dough and tough buns.');
n.add('<strong>Flavourings:</strong>');
	n.sub('<strong>Spices:</strong> All Spice is my default, but I also use Mixed Spice too and no one would ever know the difference. Sub with 1 tsp cinnamon and &frac12; tsp each cloves and nutmeg.');
	n.sub('<strong>Sultanas:</strong> Some recipes say to add sultanas after the dough has been kneaded or risen. If you do this, you’ll find it very hard to disperse them evenly throughout the dough. By adding them before kneading, some do get squished. But it’s not noticeable in the end result.');
	n.sub('<strong>Orange:</strong> Use 2 oranges if you want a more prominent orange flavour, or switch for &frac12; cup candied citrus peel.');
	n.sub('<strong>Chocolate Chips:</strong> Use 2 cups instead of the sultanas. Any more and you end up with quite a gooey melted chocolate centre!');
n.add('Dough takes ~5 minutes, speed 2 with KitchenAide. Add the extra flour if required so the dough comes away from the bowl. The trick is to use the minimum to keep the dough soft so it rises easily (makes fluffy buns), but just enough so the dough doesn’t massively stick to your fingers (should be bit sticky though). Tough dough from too much flour makes tough buns!');
n.add('<strong>Warm place for dough:</strong> This is what I do all year round - use my dryer. Laugh - but try it! Run the (empty) dryer for 1 - 2 minutes, then place the bowl inside. If you do that, the dough will rise in 40 minutes. Even if it’s snowing outside!');
n.add('You can use any jam to get the glossy finish. Apricot is best because it’s clear(ish). Red jams will have more colour. OR sub with honey or golden syrup. Also sub Maple syrup, but skip the water.');
n.add('<strong>Make Ahead:</strong> ');
	n.sub('Follow steps to form the balls per the recipe and place in tray, ready for step 5, except put it in the fridge instead. Leave overnight. Then remove from fridge and put it in a very warm place. ');
	n.sub('Once the fridge chill is gone and the dough is back at room temperature, it will then start step 5. It takes 2.5 - 3.5 hrs to finish after taking it out of the fridge. Then bake per recipe! (Bonus: They are even tastier if you make ahead because the dough develops flavour overnight!)');
n.add('As with all homemade bread, it is best served on the day it’s baked. Stays fresher and softer if you use bread flour. For the day after, reheating makes all the difference to make them soft and moist again - 15 sec in the microwave! These freeze great, then just defrost. ');
n.add('To reheat batches, I pop them on a tray and cover with foil (to avoid the surface getting too crisp), then reheat at 160&deg;C for 8 minutes or so.');


