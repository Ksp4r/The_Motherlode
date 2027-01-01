const recipeData = {"title":"Shortcrust Pie Pastry","version":"3.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





h = new header(`Shortcrust Pie Pastry`,`Method`);
	h.add('My go-to pie crust I’ve been loyal to for more years than I can remember, a classic pie crust also known as shortcrust pastry. Flaky and easy with a dough that comes together in 1 minute using a food processor, though you can just use your hands. Use for Sweet and savoury pies! Makes pastry for 23cm pie dish or tart tin (serves 8 - 12 people). Double it for a covered pie.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 1, 'Pie');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
	i.add(185, 'g plain flour');
	i.add(2, ' tsp sugar<note-ref>, skip for savoury pie</note-ref>');
	i.add(0.5, ' tsp salt');
	i.add(115, 'g unsalted butter<note-ref>, cold, 1cm cubes, note 1</note-ref>');
	i.add(2.5, ' tbsp water<note-ref>, ice cold, extra as needed</note-ref>');


m = new method('Dough:');
	m.add('<strong>Proccessor Option:</strong> Place flour, sugar and salt in food processor. Pulse twice to combine. Scatter butter across surface. Pulse 5 times until the largest pieces are the size of chickpeas. With the motor running on low, pour 2.5 tbsp of water into the tube feeder. Keep blitzing for 10 seconds until crumbs form. <note-ref>Pinch between fingers - they should stick and form a dough.</note-ref>');
	m.add('<strong>Hand option:</strong> Whisk flour, sugar and salt in large bowl. Rub butter into flour with tips of fingers until it resembles crumbs - it should look the same as using a food processor. Mix in cold water with rubber spatula, then proceed with steps below.');
	m.add('Tip crumbs out onto work surface and bring together to a dome. <note-ref>don’t knead.</note-ref> Pat into 2cm thick disc.');
	m.add('Wrap in clingwrap then refrigerate 1 hour. <note-ref>Up to 2 days, otherwise freeze.</note-ref>');

m = new method('Rolling Out:');
	m.add('Sprinkle work surface with flour, unwrap dough and place on the flour. Sprinkle top with flour, dust rolling pin with flour. Roll out into 32.5cm round. Patch up and roll over cracks as necessary.');
	m.add('Gently roll the pastry so it wraps around the rolling pin and unroll it over the pie dish. Drape pastry into pie tin. <note-ref>Do not stretch/pull, causes shrinkage.</note-ref>');
	m.add('If making a pie with no lid, trim edges with scissors leaving a 1cm overhang. If making a pie with a lid, trim edges so they align with the edge of the pie tin with no overhang.');
	m.add('Tuck excess under, if appliable <note-ref>(ie per step above, if making a no lid pie)</note-ref>. Then crimp or decorate edge as desired.');
	m.add('Put pie crust in the freezer for 15 - 30 minutes while oven heats up. This helps prevent shrinkage, firms up the butter again <note-ref>(which adds flakiness!)</note-ref> and helps to ensure decorative crimped edges remain in tact.');

m = new method('Blind Baked:<note-ref>To be used for pies that are baked once filled.</note-ref>');
	m.add('Preheat oven to 200&deg;C. Place 2 large pieces of baking paper over the pastry in an "X", then fill with baking beads or lots of rice or dried beans to weigh it down. <note-ref>Note 2.</note-ref>');
	m.add('Bake for 15 minutes, then remove from oven.');
	m.add('Use excess paper to CAREFULLY remove hot beads, then return to oven for 5 minutes or until base is light golden. <note-ref>Doesn’t need to be cooked through.</note-ref>');
	m.add('Remove from oven and cool for 15 minutes in the pie tin before filling. <note-ref>Avoids a soggy base.</note-ref>');

m = new method('Fully Baked:<note-ref>To be used for pies that are not baked once filled.</note-ref>');
	m.add('Preheat oven to 195&deg;C. Place 2 large pieces of baking paper over the pastry in an "X", then fill with baking beads or lots of rice or dried beans to weigh it down. <note-ref>Note 2.</note-ref>');
	m.add('Bake for 25 minutes, then remove from oven.');
	m.add('Use excess paper to CAREFULLY remove hot beads, then return to oven for 15 minutes or until base is golden and cooked through.');
	m.add('Remove from oven and allow to fully cool in the pie tin before filling.');

n = new notes();
	n.add('The key to flaky crumbly pie crusts is to end up with teeny tiny little bits of cold butter all through the pastry when it goes into the oven. The butter melts then creates air pockets which makes the pastry flaky. Butter softens and melts as you work with it, which is why there are refrigeration steps and the recipe specifically calls for cold butter and cold water. So if it’s warm where you are, and it takes you longer than 5 - 7 minutes to roll out the dough, press into tin, crimp edges and get it into the oven, refrigerate the dough for 15 minutes or so before baking.');
	n.add('Pie weights stop the base from puffing up and helps reduce pastry shrinkage.');

n = new nutrition();
	n.serve = '1 whole pie crust';
	n.energy.cals = 1384;
	n.protein.g = 16;
	n.fat.g = 80;
	n.sfat.g = 48;
	n.chol.mg = 208;
	n.carbs.g = 136;
	n.Fe.mg = 8.8;
	n.Na.mg = 1880;
	n.K.mg = 192;
	n.Ca.mg = 48;
	n.vitA.IU = 2480;
n.show();


