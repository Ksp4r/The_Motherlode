const recipeData = {"title":"Ricotta Slice","version":"2.4.0","type":"Side","meal":["Side"],"style":[],"diet":["Gluten Free","Vegetarian","Nut Free"],"hero":["Ricotta"],"keyword":[]}

//Version 2.4.0






h = new header("Ricotta Slice");
	h.add('This is a lovely savoury slice that goes well for lunch, brunch, travel or snack time. Packed with lots of greens, the slice is fresh, creamy and delicious.');

i = new info('Cook Time', '1 hr 20 min');

i = new serving('Yield', 8, 'Serves');;

i = new info('Derivative','Your Life Choices');

i = new ingredient();
	i.add(1, ' bunch kale','roughly chopped, stems removed');
	i.add(2, ' tbsp extra virgin olive oil');
	i.add(350, 'g watercress','leaves picked');
	i.add(6, ' green onions','thinly sliced');
	i.add(2, ' tbsp dill','finely chopped');
	i.add(0.25, ' cup curly parsley','finely chopped');
	i.add(360, 'g fresh ricotta');
	i.add(4, ' eggs','lightly whisked');
	i.add(150, 'g feta','crumbled');
	i.add(10, ' sheets phyllo pastry');
	i.add(100, 'g butter','melted');

m = new method();
	m.add('Heat oil in a large frying pan over medium heat. Add the greens to the heated pan and cover, cooking for about 3 minutes until wilted.');
	m.add('Transfer greens to a colander to cool completely. Firmly press against the colander to remove any excess water.');
	m.add('In a large bowl, combine the greens, onion, dill, parsley, ricotta, feta and egg. Season with salt and pepper');
	m.add('Preheat the oven to 180&deg;. Grease an 18 x 26cm slice pan.');
	m.add('Lightly brush oone sheet of phyllo pastry with melted butter. Place another sheet on top and repeat for a total of 5 sheets. Carefully lift into the slice pan.');
	m.add('Spread the greens mixture over the phyllo pastry and smooth.');
	m.add('Top with the remaining 5 sheets, <note-ref>brushing each one with butter.</note-ref>');
	m.add('Tuck the pastry along the edges to enclose. Brush the top with the remaining melted butter and bake for 1 hour or until browned.');

n = new notes();
	n.add('Slices do not freeze well.');
	n.phyllo();

n = new nutrition();


