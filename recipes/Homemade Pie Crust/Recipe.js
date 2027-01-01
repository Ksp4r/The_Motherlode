const recipeData = {"title":"Homemade Pie Crust","version":"1.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Homemade Pie Crust`,`Method`,`Take your pie game to the next level with this Homemade Pie Crust recipe. If you’re looking for the perfect flaky pie crust, call off the search and start baking! This is it.`);
	
i = new info('Prep Time', '20 min');
	
i = new info('Cook Time', '30 min');
	
i = new serving('Yield', 1, 'Crusts');
	
i = new info('Derivative','Shugary Sweet');
	
i = new ingredient('');
	i.add(2, ' cups plain flour');
	i.add(1, ' pinch salt');
	i.add(0.75, ' cup unsalted butter<note-ref>, chilled</note-ref>');
	i.add(2, ' egg yolkes');
	i.add(4, ' tbsp ice water');
	
m = new method('');
	m.add('In a large bowl, sift flour and salt together. Cut the chilled butter into pieces and add to the bowl of flour. Using your fingers, pinch the butter and flour together to combine. Continue until no large clumps of butter remain.  ');
	m.add('In a small bowl, combine the egg yolks and ice water. Add the egg and water mixture, a little at a time, to the flour and butter, mixing quickly with a fork. Once all the liquid has been added, you should be able to squeeze a portion of dough in your hand, and it should hold together.');
	m.add('Transfer the dough to a clean work surface and continue to form the dough into a flat disc. Shaping it like this will make it easier to roll out later. Cover the dough with plastic wrap and place it in the refrigerator to rest for approximately 30 minutes.');
	m.add('When the dough is done chilling, lightly flour your work surface and unwrap the dough.');
	m.add('Flour the top of the disc of dough and, using a rolling pin, begin to push down <note-ref>(do not roll)</note-ref> and flatten the dough. To ensure that the dough isn’t sticking to your work surface, periodically turn the dough, about a quarter turn.');
	m.add('Once your disc has been flattened to a diameter of about 20cm, begin rolling out the dough. <note-ref>If any cracks start to form along the edges, seal them back together with your fingers. You can use a little bit of water to aid in this. However, if you add too much water, it can make your dough very sticky and hard to work with. If you leave the cracks, they will only get larger.</note-ref> Continue to roll the dough until it is about 3mm thick.');
	m.add('To transfer the crust to your pie plate, roll it up onto your rolling pin. And then roll it back out so that it covers your plate. Push the crust down into your pie plate and trim off the excess dough that hangs over the edge.');
	m.add('Using a fork, poke holes in the bottom of the crust. Use in your favorite pie recipes!');
	
m = new method('To Blind Bake:');
	m.add('If your recipe calls for a blind-baked crust or a pre-baked crust, use baking paper to line the inside of the crust, shaping it around the inner edges to form a mold of the crust.');
	m.add('Fill the lined bottom of the crust with pie weights or dried beans. Bake immediately at 205&deg;C for 15 minutes.');
	m.add('Remove the pan from the oven, and carefully lift out the parchment paper with weights. <note-ref>If the bottom crust has started to bubble up, poke it with a fork a few times.</note-ref>');
	m.add('Return the crust to the oven for 11-13 minutes for a partially baked pie crust <note-ref>(it should be lightly browned)</note-ref>, or 15-17 minutes for a fully baked pie crust <note-ref>(it should be a deep golden brown)</note-ref>.');
	
n = new notes();
	n.add('Chilled dough is much easier to roll out and work with. If you aren’t going to make the crust immediately, it can rest in the refrigerator for up to 4 days.');
	
n = new nutrition();
	n.serve = '1 whole crust';
	n.energy = '280kcal';
	n.protein.v = '4g';
	n.fat.v = '19g';
	n.sfat.v = '11g';
	n.chol.v = '92mg';
	n.carbs.v = '24g';
	n.fibre.v = '1g';
	n.Na.v = '22mg';
n.show();
	


