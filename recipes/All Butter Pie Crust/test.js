const recipeData = {"title":"All Butter Pie Crust","version":"3.0.0","type":"Method","meal":["Method","Pie"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":[],"keyword":[]}

//Version 3.0.0

h = new header(`All Butter Pie Crust`,`Method`);
	h.add('This easy all butter pie crust recipe is made with just four ingredients. It’s fast and can be made in the food processor or by hand. It’s the perfect pie crust for all your pie recipes!');

i = new info('Prep Time', '15 min');

i = new info('Chill Time','30 min');

i = new serving('Yield', 10, 'serves');

i = new info('Derivative','Dorothy Kern');

{let i = new ingredient();
	i.add(113, 'g unsalted butter','diced and chilled');
	i.add(155, 'g plain flour');
	i.add(0.5, ' tsp salt');
	i.add(2, ' tbsp ice water');

}

m = new method('Food Processor:');
	m.add('Combine flour and salt in food processor. Pulse once to mix. Add butter and process until it resembles coarse crumbs.');
	m.add('Add 1 tablespoon of water and pulse a few times. <note-ref>I always add a second tablespoon of water and pulse until the dough forms a ball. This takes a few seconds.</note-ref> If you find your mixture is too dry, you can add another tablespoon of water, one teaspoon at a time. ');
	
m = new method('By Hand:');
	m.add('Add flour, butter, and salt to a large bowl. Cut your butter in using a pastry cutter. Work in one tablespoon of water at a time. <note-ref>I find I need to use 2-3 tablespoons of water when I’m doing this by hand.</note-ref>', 1);

m = new method('Shape and Chill:');
	m.add('Turn the dough out onto a silicone baking mat, if you have one. <note-ref>If you don’t, you’ll need to flour your surface.</note-ref> Press the dough ball into a disk and roll to about 6mm thickness. <note-ref>If it sticks to the rolling pin, place a sheet of wax paper on top of the dough so you don’t have to add more flour. Be sure to flip and rotate your dough as you go so it does not stick to your surface.</note-ref> Roll out the dough larger than your pie plate. <note-ref>About 30cm for a 22.5cm pie plate.</note-ref>');
	m.add('Place in pie plate and press to fit. Tuck under any overhang and crimp or use the tines of a fork to decorate the edges. Chill for at least 30 minutes before filling. <note-ref> If blind baking, chill for at least 2 hours or freeze for 30 minutes before baking.</note-ref>');

m = new method('To Blind Bake:');
	m.add('Preheat oven to 220&deg;C.', 1);
	m.add('Place baking paper in the bottom of the pie crust, making sure to make the paper flush with the crust. Fill the pie with pie weights, rice, lentils, or beans. <note-ref>The rice, lentils, and beans will not be usable for cooking after blind baking in this manner.</note-ref>');
	m.add('Place pie on a cookie sheet. Bake for 10-15 minutes, or until the edges of the crust are starting to brown. </note-ref>If you’re making lemon meringue pie or some other pie that will be filled and baked again, stop at this point and continue with the recipe you’re using.</note-ref> This is a "partially baked" pie crust.');
	m.add('Remove the crust from the oven. Carefully remove the baking paper and pie weights. Using a fork, poke holes all over the bottom of the crust.');
	m.add('Bake for an additional 10-15 minutes, or until crust is browned and cooked through. Cool before filling as desired.');
	
n = new notes();
	n.add('Make sure your butter is diced and cold before starting. Make sure you’re using ice water also.');
	n.add('If you are using salted butter, reduce salt to &frac14; teaspoon.');
	n.add('Double the pie crust to make a 2-crust or lattice topped pie: just double all the ingredients but start with 2 tablespoons water and work up from there, it may only need 2-3 tablespoons.');
	n.add('Remember that not all crusts will bake the same. Make sure to keep an eye on the crust after the first round of baking - if it looks fully baked then it might already be done. If you’re using a frozen store-bought crust, I suggest following the package directions');
	
n = new nutrition();
	n.energy.cals = 138;
	n.carbs.g = 11;
	n.protein.g = 1;
	n.fat.g = 9;
	n.sfat.g = 5;
	n.chol.mg = 24;
	n.Na.mg = 117;
	n.K.mg = 16;
	n.vitA.IU = 285;
	n.Ca.mg = 5;
	n.Fe.mg = 0.7;
n.show();



