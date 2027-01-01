const recipeData = {"title":"Gingerbread Men","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Gingerbread Men`,`Dessert`,`Classic gingerbread men! I love these because you can actually taste the spices. Smells like Christmas when theyíre baking! <br/>TOP TIP: The dough is quite sticky to work with (but sticky dough = moist cookie!). The trick is to make sure itís cold - so if it gets too sticky, return to refrigerator for a bit at anytime during roll out/cutting process.`);

i = new info('Prep Time', '30 min');

 i = new info('Cook Time', '40 min');

 i = new serving('Yield', 20, 'Cookies');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('Dry Ingredients:');
i.add(450, 'g plain flour');
i.add(3, ' tsp baking powder');
i.add(1, ' tbsp ground ginger');
i.add(2, ' tsp cinnamon');
i.add(1, ' tsp mixed spice<note-ref>, note 1</note-ref>');
i.add(0.25, ' tsp ground cloves<note-ref>, note 2</note-ref>');

i = new ingredient('Wet Ingredients:');
i.add(85, 'g unsalted butter<note-ref>, softened, note 3</note-ref>');
i.add(150, 'g brown sugar<note-ref>, note 4</note-ref>');
i.add(1, ' large egg<note-ref>, room temperature, note 5</note-ref>');
i.add(2, ' tsp vanilla extract');
i.add(180, 'g molasses<note-ref>, light / true, NOT blackstrap, note 6</note-ref>');

m = new method('');
m.add('Whisk Dry Ingredients together in one bowl. ');
m.add('In a separate bowl, cream the butter and sugar together using a stand mixer or electric beater on speed 7 for 2 minutes, or until light and fluffy. ');
m.add('Add the egg and vanilla, then mix on speed 5 until combined. <note-ref>~30 seconds.</note-ref> ');
m.add('Add the molasses, mix for 1 minute using speed 2.');
m.add('Add &frac14; of the Dry ingredients, then mix until you Canít see flour. <note-ref>Start on speed 1 to stop flour flying everywhere!</note-ref> Repeat until all Dry ingredients are mixed in, then mix for further 15 seconds. <note-ref>Dough should be soft and a bit sticky.</note-ref>');
m.add('Pat dough into a disc shape, wrap in the cling wrap and refrigerate for at least 2 hours or until firm. <note-ref>Can refrigerate 5 days or freeze 3 months.</note-ref>');
m.add('Preheat the oven to 190&deg;C and set a shelf in the middle. Line 3 baking trays with baking paper.');
m.add('Take the dough out of the refrigerator and cut into half. Wrap half and return to the fridge.');
m.add('Sprinkle a sheet of baking paper very lightly with flour. Place dough on top, sprinkle surface very lightly with flour. Place another sheet of baking paper on top. Roll dough out until 4mm thick using a rolling pin. As you work, flip and if paper is wrinkling, peel it off then put if back on, smoothing out wrinkles.');
m.add('Use a gingerbread cookie cutter to cut out gingerbread men shapes, firmly pressing to cut all the way through. If the dough sticks to the cutter, dip it into flour.');
m.add('Use a palette knife <note-ref>, or large knife,</note-ref> to transfer shapes onto baking sheet. Place 6 on the first sheet. Tidy edges if necessary using a butter knife.');
m.add('Bake for 12 minutes for classic light golden, or 14 minutes for dark golden and crisp. Then remove and cool fully on tray. Meanwhile, gather scraps of dough, press together then roll out again. If dough is sticky, return to refrigerator and work on the other half of the dough instead. Repeat rolling out and cutting out. You should have 18 to 20 gingerbread men in total, <note-ref>depending on cutter size.</note-ref>');
m.add('Fill and bake 2<sup>nd</sup> and 3<sup>rd</sup> tray with gingerbread men, <note-ref> 6-8 on each tray. I find the workflow that works best is baking one tray at a time (roll / cut-out / fill / bake one tray while you prepare the next. </note-ref>');
m.add('Fully cool on trays, then decorate! Use a half batch of ' + lnk('Royal Icing','Royal Icing') + ' to pipe and stick on decorations. It sets hard and Doesnít soak into cookies. <note-ref>The recipe makes more than you need, but itís impractical to make less. So freeze leftovers in fully sealed piping bag for future use.</note-ref>');

n = new notes();
n.add('Mixed spice is a store-bought blend of spices used in a lot of holiday dishes, and it gives Gingerbread Men that really amazing special Christmas touch. Smells of Christmas! Standard spice in the UK and Australia, but if you canít find it, hereís how to make it:');
	n.sub('&frac14; tsp cinnamon');
	n.sub('&frac14; tsp all spice');
	n.sub('&frac18; tsp nutmeg');
	n.sub('&frac18; tsp cloves');
	n.sub('&frac18; tsp ginger');
	n.sub('&frac18; tsp coriander');
	n.sub('If youíre missing one or two of the above, donít fret, just skip it and replace with the same amount of ginger powder. So many spices going on in these cookies anyway, you wonít miss it! ');
n.add('Cloves are optional but add a nice hit of spice and warmth to the dough.');
n.add('Softened butter is technically 17&deg;C. It should be malleable but should not make your fingers shiny with grease when you touch it. If itís too soft, this will compromise your cookie dough results!');
n.add('Iíve used ordinary brown sugar here. Light brown sugar results in a slightly lighter colour gingerbread and dark brown sugar can also be used which yields a richer, deeper brown colour.');
n.add('Large eggs are typically a 55-60g egg, labelled as ‚Äúlarge eggs‚Äù on the carton. Make sure itís at room temperature. Fridge cold eggs wonít blend in well and might cool the butter, which is not good.');
n.add('Molasses is essential for that rich, caramel gingerbread flavour! Golden syrup makes a great sub, or treacle. Honey will also work, but cookie will spread a touch more, not be quite the same deep golden colour and not have the same rich flavour (but still very, very good!). Maple syrup is too thin and will lose its flavour. Molasses sugar cannot be substituted either.');
n.add('<strong>Rolling:</strong>');
	n.sub('Gingerbread dough is quite soft and sticky, which is what makes the cookies moist instead of dry inside. Refrigeration makes the dough easier to work with. So at any point during rolling/cutting process, you can stop and refrigerate to make it easier to work with (be sure to cover dough with cling wrap).');
	n.sub('Rolling out between baking/parchment paper is easiest. Do not use too much flour otherwise you will have white dust on the cooked gingerbread. When rolling, paper on the underside wrinkles as dough spreads out (which blemishes dough surface), so flip dough, peel off wrinkled paper then put it back on, smoothing out wrinkles.');
n.add('If you want a softer cookie with the signature golden colour, stick to 12 minutes cook time. For a crunchier cookie with more colour, bake 14 minutes. The cookies will be soft straight from the oven, but will harden upon cooling. Note however, crispy cookies go soft the next day. They just wonít stay firm!');
n.add('These cookies last for 1 week in a tightly-sealed airtight container. Actually, I just ate one that was two weeks old and it was a bit dry but still delicious - no one would complain! The recommended icing for Gingerbread Men will not soften the cookies.');
n.add('You can refrigerate the dough for up to 5 days or even freeze for up to 3 months. Thaw in fridge then use per recipe.');

n = new nutrition();
n.serve = '1 cookie <note-ref>20g, excluding icing</note-ref>';
n.energy = '181cal';
n.protein.v = '3g';
n.fat.v = '5g';
n.sfat.v = '3g';
n.chol.v = '20mg';
n.carbs.v = '33g';
n.sugar.v = '16g';
n.fibre.v = '1g';
n.Fe.v = '2mg';
n.Na.v = '11mg';
n.K.v = '263mg';
n.Ca.v = '72mg';
n.vitA.v = '139IU';
n.show();



