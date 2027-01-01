const recipeData = {"title":"Apple Pie Poke Cake","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Apple"],"keyword":[]}

//Version 2.3.1






h = new header(`Apple Pie Poke Cake`,`Dessert`);
	h.add('Savor the flavors of fall with this Apple Pie Poke Cake recipe. Perfectly sweetened white cake meets homemade apple pie filling to help you transition from summer to autumn. Vanilla pudding and whipped cream make this simple apple cake even more decadent!');

i = new info('Prep Time','3 hrs 30 min');
  
i = new serving('Yield', 16, 'Serves');

i = new info('Derivative','Shugary Sweets');

i = new ingredient('');
	i.add(1, ' white cake');
	i.add(1, ' cup light brown sugar','packed');
	i.add(4, ' cup Crunch Pak apple slices','diced, with or without skin');
	i.add(0.25, ' cup water');
	i.add(1, ' tsp cinnamon');
	i.add(0.25, ' tsp nutmeg');
	i.add(0.25, ' tsp salt');
	i.add(395, 'g sweetened condensed milk');
	i.add(1, ' box instant vanilla pudding mix','95g');
	i.add(2, ' cups milk');
	i.add(1, ' tsp cinnamon');
	i.add(340, 'g whipped topping','thawed');

m = new method('');
	m.add('Prepare white cake according to box directions for a 32.5 x 22.5cm cake. While cake is baking, in a large skillet, whisk together the brown sugar with water, 1 tsp cinnamon, nutmeg and salt. Heat over medium high heat until bubbly, then add diced apples. Reduce heat to low and simmer apples about 12-15 minutes.');
	m.add('When cake is done baking, poke holes all over. Pour can of sweetened condensed milk over hot cake. Then pour apple mixture. Spread and smooth until apples are evenly disbursed over top of cake and liquids have drained into the poked holes of the cake. Refrigerate 3-4 hours or overnight.');
	m.add('While cake is in refrigerator, whisk the vanilla pudding with milk and 1tsp cinnamon until smooth. Refrigerate until ready to serve. When ready to serve cake, combine pudding mixture with thawed whip. Spread over cake, slice and serve.');




