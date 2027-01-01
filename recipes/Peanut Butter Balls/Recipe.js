const recipeData = {"title":"Peanut Butter Balls","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





	
h = new header(`Peanut Butter Balls`,`Dessert`,`Make sure to make a double batch and share one. Everyone loves a good peanut butter candy. This is an age old recipe, better than any Reese’s Peanut Butter Cups!`);

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '20 min');

i = new serving('Yield', 36, 'Balls');

i = new info('Derivative','Dorothy Kern');

i = new ingredient('');
	i.add(283, 'g creamy peanut butter');
	i.add(84, 'g butter');
	i.add(311, 'g icing sugar');
	i.add(1, ' tsp vanilla');
	i.add(285, 'g melting chocolate');

m = new method('');
	m.add('In a mixing bowl, cream the peanut butter and butter together with a hand mixer. Slowly add the powdered sugar until well combined. Add the vanilla.');
	m.add('Line a large cookie sheet with baking paper. Scoop 2&frac12;cm balls of the peanut butter mixture and roll into a ball. Place on the cookie sheet. Continue until all the peanut butter mixture is gone.');
	m.add('Refrigerate for 20 minutes until hardened. In a microwave safe bowl, melt the chocolate for 30 seconds. Stir and if not completely melted add for an additional 10 seconds, stir and repeat as necessary. <note-ref>Refer to package directions for melting instructions as well.</note-ref>');
	m.add('Remove the peanut butter balls from the refrigerator. Using a toothpick, dip one ball at a time into the chocolate until covered. Place back on the lined cookie sheet. Let harden completely before serving. <note-ref>Store in an airtight container in the refrigerator up to 5 days.</note-ref>');

n = new notes();
	n.add('The dough comes together easily if using a stand mixer. If you’re using a hand mixer, you might want to reduce the sugar to 2&frac12; cups.');
	n.add('Make sure you’re using SALTED butter. If you’re using unsalted add &frac14; tsp salt.');
	n.add('This recipe does work. Just have patience with mixing - it takes awhile to get the mixture all together.');

n = new nutrition();
	n.serve = '1 ball';
	n.energy = '98kcal';
	n.protein.v = '2g';
	n.fat.v = '6g';
	n.sfat.v = '2g';
	n.chol.v = '5mg';
	n.carbs.v = '11g';
	n.sugar.v = '10g';
	n.fibre.v = '1g';
	n.Fe.v = '1mg';
	n.Na.v = '50mg';
	n.K.v = '48mg';
	n.Ca.v = '4mg';
	n.vitA.v = '58IU';
n.show();



