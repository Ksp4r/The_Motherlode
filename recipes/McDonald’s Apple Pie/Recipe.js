const recipeData = {"title":"McDonald‚Äôs Apple Pie","version":"2.3.1","type":"Dessert","meal":["Dessert","Pie","Snack"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Apple"],"keyword":[]}

//Version 2.3.1






h = new header(`McDonaldís Apple Pie`,`Dessert`);
	h.add('Thereís nothing better than a famous apple pie from McDonaldís, right? Not so fast! Try making my McDonaldís Apple Pie recipe and you can be the judge.');

i = new info('Prep Time','30 min');

i = new info('Cook Time','25 min');

i = new serving('Yield', 8, 'Pies');

i = new info('Derivative','Gemma Stafford');

i = new ingredient();
	i.add(57, 'g butter');
	i.add(4, ' apples','peeled, cored and diced small');
	i.add(115, 'g brown sugar');
	i.add(2, ' tsp cinnamon');
	i.add(0.5, ' tsp salt');
	i.add(1, ' lemon','juiced');
	i.add(3, ' tsp cornflour');
	i.add(1, ' tbsp water');
	i.add(2, ' portions ' + lnk('Easy Puff Pastry','Homemade Puff Pastry'),'or store bought');
	i.add('Egg wash');
	i.add('Cinnamon sugar','for dusting');

m = new method();
	m.add('Preheat the oven to 200&deg;C. Line 2 baking trays with baking paper.');
	m.add('In a shallow saucepan over medium heat, combine butter, apples, brown sugar, cinnamon, salt and lemon juice and cook gently until most of the liquid reduces and the apples have softened.');
	m.add('In a small bowl mix the cornflour and water to make a slurry. Add this to the cooked apples, stirring as you go, then allow to cook for 2 minutes to thicken the filling before removing it from the heat. Set the filling aside to cool down completely.');
	m.add('Once the filling is cool, roll out the puff pastry on a floured surface to roughly 3mm thick. Cut into 12 x 15cm rectangles and transfer to your prepared trays. <note-ref>You can re-roll the pastry and make even more pies.</note-ref>');
	m.add('Lay 1 - 2 heaped teaspoons of apple filling in the center of each pastry rectangle. Brush the edges with a touch of egg wash or milk, fold over, press and seal with the tines of a fork.');
	m.add('Cut 3 slits in the top of each pastry for venting, brush with egg wash or milk and sprinkle generously with cinnamon sugar.');
	m.add('Bake 25 - 30 minutes until pastry is puffed and golden. Enjoy warm with cream.');

n = new notes();
	n.add('Once cool, the apple filling can be kept in the fridge for up to 5 days. it can also be frozen.');
	n.add('Store any leftovers in the fridge for up to 2 days. Warm in a 150&deg;C oven for 10 minutes to crisp before serving.');
	n.add('A sharp, crisp, dessert apple will be best for this dessert. Adjust the sugar to taste.');
	n.add('User Comments:');
		n.sub('Instead of baking them, I put them in the freezer for 30 minutes (not touching), then I gather them all into the same container freeze them all. Then I have ‚Äúfresh‚Äù apple pies for a month, whenever the mood strikes me.');
			n.sublist.setAttribute('class','quote');


