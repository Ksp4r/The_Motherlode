const recipeData = {"title":"Aki's Tsoureki","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":[],"keyword":[]}

//Version 3.0.0





base = 2;

h = new header(`Aki's Tsoureki`,`Dessert`);
	
i = new info('Prep Time','25 min');
	
i = new info('Cook Time', '1 hr');
	
i = new info('Wait Time','2 hrs');
	
i = new serving('Yield',2, 'loaves');
	
i = new info('Derivative','Akis Petretzikis');
	
i = new ingredient('Yeast Mixture:');
	i.add(150, 'g hard flour');
	i.add(120,'g water','room temperature');
	i.add(25,'g yeast','or double of fresh yeast');
	
i = new ingredient('Dough Mixture:');
	i.add(200, 'g milk');
	i.add(100, 'g butter','cubed');
	i.add(1, ' orange','zest only');
	i.add(14, 'g Mahleb');
	i.add(300, 'g sugar');
	i.add(3, 'g mastic');
	i.add(1, 'tsp vanilla extract');
	i.add(200, 'g egg','including shell');
	i.add(1, ' pinch salt');
	i.add(850, 'g hard flour');
	i.add(100, 'g butter','melted');

i = new ingredient('Egg wash:');
	i.add(1, ' egg yolk');
	i.add(1, 'tbsp water','mixed with yolk');
	
i = new ingredient('To Bake:');
	i.add('Almond slivers');
	
m = new method('Mix the Yeast:');
	m.add('In a mixer’s bowl, add the flour, water and yeast. Whisk by hand and set aside for 15 minutes so the yeast can activate.');
	
m = new method('Mix the Dough:');
	m.add('Beat the 1 tablespoon of sugar and mastic with a mortar and pestle until finely ground.');
	m.add('In a saucepan, add mastic mixture, milk, cubed butter, orange zest, Mahleb, vanilla extract and the remaining sugar.');
	m.add('Place over low heat and whisk continuously, until the butter melts and all of the ingredients are completely incorporated. <note-ref>You do not want the mixture to come to a boil! You only want it to become warm.</note-ref> Remove from heat and allow to cool for 5-10 minutes.');
	m.add('Add the eggs and salt. Whisk thoroughly, then add to the yeast in the mixer’s bowl. Beat for 5 minutes on low speed with the hook attachment.');
	m.add('Add the flour and continue beating for 10-14 minutes. <note-ref>Begin beating on low speed until all of the flour is incorporated and then you can turn speed up.</note-ref>');
	m.add('Add the melted butter and beat on low speed for 5-7 minutes, until all of the butter is absorbed. <note-ref>When the dough completely pulls back from the sides of the bowl, it is ready.</note-ref>');
	m.add('Brush a separate bowl with some vegetable oil and transfer dough to it. Cover with plastic wrap or a towel and set it aside for 1 - 1&frac12; hours, until it doubles in size.');
	
m = new method('Form the Loaves:');
	m.add('Divide the dough into two parts and then divide each part in half again to create four equal sized pieces. Shape into round strips that are about 50 cm each.');
	m.add('Connect the four ends on one side and braid the strips together into a single braided loaf.');
	m.add('Carefully transfer to a baking pan lined with baking paper and follow the exact same process to make the second loaf.');
	m.add('Preheat oven to 150&deg;C (fan forced). Cover both loaves with a towel and allow them to rise for about 30 minutes.');
	m.add('Brush with egg wash and sprinkle with almond slivers. Bake for 50 - 60 minutes. When ready, remove from oven, allow to cool and serve.');
	
n = new notes();
	n.add('If you’re making tsourekia for the first time, try making 4 small loaves instead of 2 large ones, and bake them for 30 minutes.');
	n.add('Mastic gum, or Mastiha, is a resin from the mastic tree, also known as Tears of Chios. It comes in translucent tea-shaped pieces, and adds a woody flavour similar to pine or cedar. Mastic gum is a kind of specialty item, but can be found locally at greek specialty stores, such as Gaganis Bros.');
	n.add('Mahleb, or Mahlepi, is a spice made from cherry seeds. Its flavour is similar to a combination of bitter almond and cherry, and is used mainly to sharpen sweets and cakes. You won’t find this at your local Woolworths. The best places to find this Middle Eastern spice is Greek or Turkish specialty stores.');
	
n = new nutrition();
	n.serve = 137;
	n.fat.g = 15.4;
	n.sfat.g = 8.6;
	n.carbs.g = 74.6;
	n.sugar.g = 22.3;
	n.protein.g = 12;
	n.fibre.g = 2.6;
	n.Na.mg = 100;
n.show();

	


