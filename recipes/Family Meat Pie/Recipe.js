const recipeData = {"title":"Family Meat Pie","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Family Meat Pie`,`Main`,`Aussies love a good meat pie. We love the hand-held ones because we get the whole thing to ourselves. But when you’ve got sharing vibes, this Family-size Meat Pie is the one you pull out. Shortcrust base, slow cooked fall-apart chunks of beef smothered in a rich gravy with a golden puff pastry lid. it’s knee-shatteringly good comfort food! I usually make the filling the day before, then refrigerate overnight. Then I do everything else on the day of serving.`);

i = new info('Prep Time', '20 min');

 i = new info('Cook Time', '4 hrs');

 i = new serving('Yield', 6, 'serves');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('Filling:');
	i.add(30, 'g unsalted butter');
	i.add(200, 'g mushrooms<note-ref>, small halved or large quartered');
	i.add(125, 'g streaky bacon<note-ref>, 1 x 1.5cm cubes');
	i.add(1, ' onion<note-ref>, 2cm cubes');
	i.add(2, ' cloves garlic<note-ref>, minced');
	i.add(1, ' stick celery<note-ref>, 1cm slices</note-ref>');
	i.add(1, ' carrot<note-ref>, halved, 1cm slices</note-ref>');
	i.add(330, 'ml Guinness<note-ref>, note 2');
	i.add(500, 'ml beef stock<note-ref>low sodium, note 3');
	i.add(250, 'ml water');
	i.add(0.25, ' tsp salt');
	i.add(0.75, ' tsp black pepper<note-ref>, coarsely crushed, plus more as desired');
i = new ingredient('Beef:');
	i.add(800, 'g chuck beef<note-ref>, 3.5cm cubes, note 1');
	i.add(0.75, ' tsp salt');
	i.add(0.5, ' tsp pepper');
	i.add(2, ' tbsp olive / vegetable / canola oil<note-ref>, extra as needed');
i = new ingredient('Beurre Manié: <note-ref>(Note 4)</note-ref>');
	i.add(37, 'g flour');
	i.add(60, 'g unsalted butter<note-ref>, softened');
i = new ingredient('Pastry:');
	i.add('Shortcrust pastry<note-ref>, homemade or store bought, note 5');
	i.add(1, ' sheet puff pastry<note-ref>, note 6');
	i.add(1, ' egg<note-ref>, lightly beaten');
i = new ingredient('To Serve:');
	i.add('Ketchup or tomato sauce');


m = new method('Cook Beef:');
m.add('Preheat oven to 180&deg;C. Sprinkle beef with salt and pepper. Heat oil in a large heavy based pot over high heat. Brown beef aggressively in 2 to 3 batches (do not crowd pot, else it gets watery instead of browning). Then remove beef into a big bowl.');

m = new method('Cook Filling:');
m.add('Wipe pot clean of burnt bits, if needed. Cool pot, add bacon. Place pot back onto medium heat. When you see some fat starting to melt, turn heat up to medium high and cook bacon until golden. Then remove into bowl with beef.');
m.add('Melt butter in the pot. Cook mushrooms until golden with a pinch of salt and pepper. Remove into separate bowl with slotted spoon.');
m.add('Add onion, garlic, carrot and celery then cook for 5 minutes until onion is soft and sweet, not too golden. Add oil if needed, but bacon fat + residual butter should be enough.');
m.add('Add beef, bacon, Guinness, water, stock, salt and pepper. Stir then bring to simmer. Cover with lid, then transfer to oven for 1 hour.');
m.add('Add mushrooms, then continue cooking in the oven for a further 1 hour. Meat should be starting to be tender at this stage.');

m = new method('Thicken Sauce and Cool:');
m.add('Remove pot from oven. Remove lid, then simmer on low heat for 20 minutes to reduce sauce. Meat should now be "fall-apart-tender" but just holding form.<note-ref> Not disintegrating.');
m.add('Mix together butter and flour until smooth.<note-ref>Beurre Manié Note 4</note-ref>');
m.add('Stir Beurre Manié into sauce. Once melted, leave on the stove for another 2 minutes. Sauce should be thicker than a normal stew, like a honey consistency. Sauce will not thicken any more in oven, so make it exactly what you want. <note-ref>Note 7.</note-ref> Also, there will be more sauce than you expect for a pie. <note-ref>Some gets absorbed by pastry but won’t make it soggy.');
m.add('Cover pot with lid, then let it cool completely, preferably overnight. <note-ref>Note 8. ');

m = new method('Assemble and Bake:');
	m.add('Make and blind bake ' + lnk('Shortcrust Pie Pastry','Shortcrust Pastry') + 'using a 23cm pie dish, whether using homemade or store bought. Then let it cool for at least 15 minutes. <note-ref>Stays crispier.</note-ref>  Turn the oven up to 200&deg;C.');
	m.add('Bring filling to room temp, do not use fridge cold. <note-ref>Note 9.</note-ref> Fill pie with filling. <note-ref>Use it all, pack it in a level surface or have slight mound.</note-ref>');
	m.add('Partially thaw puff pastry. <note-ref>Do not cut.</note-ref> Brush lip of pie crust base with egg, then top with puff pastry sheet. Trim excess with scissors, press to adhere to edges. Then press the tip of a fork around the edge to make little crimps. <note-ref>To further adhere + decorative. </note-ref> ');
	m.add('Brush top with remaining whisked egg, then make a 2.5cm X incision in middle to allow steam to escape. <note-ref>Stops lid doming. </note-ref>');
	m.add('Bake 45-50 minutes until top is super golden. Rest 5 minutes. Save Nagi a slice. Then serve remainder with ketchup or Aussie tomato sauce!');

n = new notes();
	n.add('Look for beef that’s nicely ribboned with fat, as it will be juicier and more tender. Don’t buy pre-cut small pieces, they will cook too quickly before the flavour in the sauce develops. It’s better to buy a big piece and cut your own to size.');
 
n.add('Other beef cuts that can be used:');
	n.sub('1.3kg beef osso bucco <note-ref>2.5cm thick</note-ref>, cook whole on bone then flake big chunks of meat off at end, start checking at 1 hr as it cooks faster than chuck.  Boneless beef ribs <note-ref>(Fattier)</note-ref> or beef cheeks <note-ref>(Pieces will warp in shape).</note-ref>');
	n.sub('Brisket not recommended. <note-ref>Too stringy / dry.</note-ref> Do not use steaks, roasts or other lean cuts.');
	n.sub('Guinness is key for rich flavour in sauce despite so few ingredients, so don’t skip it! Stout is also excellent.');

n.add('Substitutions:');
	n.sub('<strong>Red wine (pinot, merlot, anything dry):</strong> Use 600ml and skip the water. Sauce colour will be more like Beef Bourguignon, slightly more elegant (French!) flavour. I love this version too.');
	n.sub('<strong>Non alcoholic option:</strong> Beer brings great depth of flavour to the sauce. So if you need to skip it, we need to replace it with something that brings similar complexity of flavour. My best suggestion is anchovies. To do this, REDUCE salt sprinkled on beef to &frac14; tsp. Finely mince 3 anchovy fillets <note-ref>(removed from oil in jar or tin)</note-ref> or 1&frac12; tsp anchovy paste. Add that with the onion and cook per recipe. Replace beer in recipe with 1 cup of beef stock <note-ref>(MUST be low sodium)</note-ref> and &frac12; cup of water. I have not tried this. But I am confident it will yield very good results having done so for similar recipes. It is what I will do if I need to make a non alcoholic version of this recipe.');

	n.add('Store bought beef stock is good! For this recipe, store bought stock yields a result quite close to using homemade, probably because the Guiness adds so much flavour and the sauce is more concentrated than typical stews. Be sure to use low sodium, else it will be too salty.');
	n.add('Beurre Manié is a French cooking technique where flour is mixed with softened butter. This is mixed into liquids to thicken it and make it glossy. It works better and is easier than the usual method of adding flour at the beginning of the stew because this sauce is thicker than typical stew sauces. So you’d need to stir constantly to ensure the base doesn’t catch, and in doing so the tender meat falls apart. It is far easier and safer to just stir the thickener in at the end.');
	n.add(lnk('Shortcrust Pie Pastry','Homemade shortcrust pastry') + ' will yield the best flavour and texture, if you have a food processor, it’s a cinch!  Else use 1 standard Australian sheet of store bought frozen shortcrust pastry <note-ref>(20cm square).</note-ref> Use offcuts to patch up as needed (use egg to glue then press firmly).');
	n.add(' <strong>Puff pastry option (so you can just buy one packet of pastry):</strong> Line base, pick with fork, cover with 2 big sheets of baking paper in a cross. Fill to top with baking beads, rice or dried beans.  Bake 200&deg;C for 20 minutes, remove beads and paper, bake 5 minutes unfilled.  Proceed with recipe. <note-ref>(pastry is thinner and not as sturdy as shortcrust. But it is still very tasty!)</note-ref>');
	n.add('Use butter puff pastry, puffs better, better flavour. You only need 1 standard Australian sheet which s 20cm square. Partially thaw, do not let it thaw completely before using <note-ref>Harder to handle. Floppy & sticky.</note-ref> Stick it back in freezer if that happens.');
	n.add('Adjust sauce as needed ie more water to loosen, or if meat is done before sauce reduced, remove meat with slotted spoon and reduce liquid. In determining sauce thickness, remember that it will not thicken any more when cooked inside the pie. So make the sauce as thick as you want it to be in the finished dish. Ensure there is a bit more sauce than you expect in the finished pie as some will get absorbed by the pastry. <note-ref>Don’t worry, it’s not soggy, there’s plenty of crisp!</note-ref>');
	n.add('It is essential to cool the filling else the puff pastry melts and it won’t puff up. Do not cool uncovered otherwise too much liquid evaporates and sauce gets too thick. To speed up cooling, can spread on tray but work quickly to cover asap. Never put piping hot things into fridge, cool on counter first then place in fridge. Overnight is best because, for all stews, flavour improves with time!');
	n.add('Fridge cold filling is stiff and thick which makes it harder to pack into the pie shell. Plus, more importantly, the puff pastry won’t cook well if it starts off resting on a fridge cold filling. Needs to be room temp - around 17&deg;C.');

n.label('Storage:');
	n.add('As with all things puff pastry, this is best served hot and fresh out of the oven! Can assemble with puff pastry lid up to 2 days in advance, but do egg wash on lid just before baking. Make sure the blind baked pie crust is cooled before filling, and that the filling is cool before putting it in. Store in fridge. Can also freeze assembled uncooked, thaw then bake per recipe.');


n.add('I never said this was diet food! Go for a long walk tomorrow.');

n = new nutrition();
	n.energy.cals = 806;
	n.protein.g = 41;
	n.fat.g = 53;
	n.sfat.g = 21;
	n.chol.mg = 173;
	n.carbs.g = 38;
	n.sugar.g = 2;
	n.fibre.g = 2;
	n.Fe.mg = 5;
	n.Na.mg = 1,243;
	n.K.mg = 955;
	n.Ca.mg = 55;
	n.vitA.IU = 2,178;
	n.vitC.mg = 3;
n.show();



