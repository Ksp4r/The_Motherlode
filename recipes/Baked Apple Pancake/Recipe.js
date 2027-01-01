const recipeData = {"title":"Baked Apple Pancake","version":"2.3.1","type":"Dessert","meal":["Dessert","Breakfast"],"style":[],"diet":["Vegetarian"],"hero":["Apple","Vanilla","Sultanas"],"keyword":[]}

//Version 2.3.1






h = new header(`Baked Apple Pancake`,`Dessert`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time','45 min');

i = new serving('Yield', 8, 'Serves');;

i = new ingredient('');
	i.add(2, ' cups flour');
	i.add(2, ' eggs');
	i.add(2, ' cups milk');
	i.add(1, ' tbsp vanilla');
	i.add(1/3, ' cup maple syrup');
	i.add(20, 'g butter or coconut oil','melted');
	i.add(1.5, ' tbsp baking powder');
	i.add(1, ' tsp cinnamon');
	i.add(2, ' tbsp collagen powder','optional');
	i.add(0.25, ' cup sultanas','optional');

i = new ingredient('Apple Topping:');
	i.add(4, ' apples','peeled and thinly sliced');
	i.add(2, ' tbsp sugar');
	i.add(20, 'g butter','cubed');

i = new ingredient('To Serve:');
	i.add('Coconut yoghurt');
	i.add('Maplye syrup');

m = new method();
	m.add('Pop your oven to 180&deg;C and lightly grease a baking tray. <note-ref>Mine was about 15cm by 30cm.</note-ref>');
	m.add('Whisk all the pancake ingredients together. When no lumps are left, pour it into your greased baking tray.');
	m.add('Peel and chop the apples and arrange them on top of the pancake mixture. No need to push the apples in; the pancake will rise enough during cooking to keep them down. Then sprinkle the sugar and the butter over the top.');
	m.add('Bake in the oven for 45 mins. Check it’s cooked by popping a toothpick or sharp knife into the middle, if it comes out clean it’s good to go.  The apples should be nice and caramelised on top too.');

n = new notes();
	n.add('Make it all up the night before and cook in the morning. The apples may brown a little, but my lot don’t mind.');
	n.add('It will work great with any fruit (even frozen berries) and truth be told, I’ve tried it with &frac13; cup choc-chips, and it’s been wonderful too. ');
	n.add('<strong>Allergens:</strong>');
		n.sub('Gluten Free:  I use cassava, but a plain GF flour would be great.');
		n.sub('Dairy-Free: Use a nut or plant milk.');
		n.sub('Egg-Free: Use 3 chia-eggs.');


