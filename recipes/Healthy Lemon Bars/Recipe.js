const recipeData = {"title":"Healthy Lemon Bars","version":"2.3.1","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Lactose Free","Gluten Free"],"hero":["Lemon","Almond","Maple Syrup","Coconut"],"keyword":[]}

//Version 2.3.1






h = new header(`Healthy Lemon Bars`,`Dessert`);
	h.add('The best healthy lemon bars that are gluten free, dairy free and paleo! The delicious shortbread crust is made with a mix of almond & coconut flour, and the light lemon filling is made with just 4 simple ingredients. These healthy lemon bars are naturally sweetened for the perfect spring treat!');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','25 min');

i = new serving('Yield', 12, 'Bars');
 
i = new info('Derivative','Ambitious Kitchen');

i = new ingredient('Crust:');
	i.add(0.25, ' cup coconut oil','melted and cooled');
	i.add(0.25, ' cup maple syrup');
	i.add(0.25, ' tsp almond extract');
	i.add(1.5, ' cups fine blanched almond flour','packed, do not use almond meal');
	i.add(2, ' tbsp coconut flour');
	i.add(0.25, ' tsp salt');

i = new ingredient('Filling:');
	i.add(1, ' lemon','zested');
	i.add(2/3, ' cup lmeon juice');
	i.add(0.5, ' cup maple syrup');
	i.add(4, ' large eggs');
	i.add(1, ' tbsp coconut flour','sifted, sub tapioca flour / arrowroot starch');

i = new ingredient('Garnish:');
	i.add('icing sugar','sifted');
	i.add('Lemon zest');

m = new method('');
	m.add('Preheat oven to 175&deg;C. Line an 20 x 20cm pan with baking paper. <note-ref>Do not use a glass pan as it will likely cause the bottom of the crust to burn.</note-ref>');

m = new method('Make the Crust:');
	m.add('Whisk together the almond flour, coconut flour and salt. Next stir in the butter, pure maple syrup and almond extract. Mix until a dough forms. Press dough evenly into prepared pan with your hands. Bake for 15 minutes.');

m = new method('Make the Filling:');
	m.add('While the crust is baking, in a medium bowl, whisk together the lemon zest, lemon juice, pure maple syrup, eggs and sifted coconut flour. You want to whisk really well so that no egg white remains visible.');
	m.add('Once crust is done baking, immediately and slowly pour filling over crust. Do not allow the crust to cool first, this is critical.');
	m.add('Lower your oven temperature to 160&deg;C, place bars immediately in oven and bake the bars for 20-25 minutes or until filling is set and no longer jiggles. Cool completely on a wire rack then refrigerate for at least 4 hours to firm up bars. Once ready to serve, use a sharp knife to cut into 12 bars. Garnish with icing sugar and a little lemon zest before serving. Enjoy!');

n = new notes();
	n.add('You’ll really want to whisk the lemon filling until no egg white is showing. Otherwise, you might see some white parts in the bars after they’re done baking.');
	n.add('When you pull the crust out of the oven make sure there aren’t any cracks in it, otherwise the filling may seep into the crust. Then, be sure to add the filling right away to your warm crust. This is crucial for ensuring that the crust and filling do not mix together while baking. Pour the filling over the crust right when it comes out of the oven and do not let the crust cool first.');
	n.add('If you overbake the bars they can crack on top. Be sure to only bake them until the filling is set and no longer jiggles. Also, make sure you do not refrigerate too soon. Let the lemon bars cool at room temperature before letting them set in the refrigerator. Otherwise, the drastic change in temperature will cause them to crack.');
	n.add('Store these lemon bars in the fridge in an airtight container for up to 3-5 days. Wrap the bars tightly before putting them in the freezer and simply let them thaw in the fridge before enjoying. They should stay good in the freezer for up to 2 months.');

n = new nutrition();
	n.serve = '1 bar';
	n.energy.cals = 189;
	n.protein.g = 4.9;
	n.fat.g = 11.5;
	n.sfat.g = 4.9;
	n.carbs.g = 18.9;
	n.sugar.g = 15.2;
	n.fibre.g = 1.5;
n.show();



