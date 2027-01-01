const recipeData = {"title":"Apple Cake","version":"3.0.0","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian"],"hero":["Apple"],"keyword":[]}

//Version 3.0.0






h = new header(`Apple Cake`,`Dessert`);
	h.add('This is a classic recipe for homemade fresh apple cake made with lots of Granny Smith apples and flavored deliciously with cinnamon, ginger, nutmeg, cloves and orange zest.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time','40 min');

i = new serving('Yield', 5 ,'Serves');

i = new info('Derivative','Laruen’s Latest');

{let i = new ingredient('');
	i.add(1.25, ' cups all-purpose flour');
	i.add(1, ' tsp baking powder');
	i.add(0.25, ' tsp salt');
	i.add(1, ' tsp ground cinnamon');
	i.add(0.25, ' tsp ground nutmeg');
	i.add(0.25, ' tsp ground ginger');
	i.add(1, ' pinch cloves ');
	i.add(6, ' tbsp butter','room temperature');
	i.add(0.5, ' cup granulated sugar');
	i.add(0.5, ' cup light brown sugar','lightly packed');
	i.add(2, ' eggs');
	i.add(1, ' tsp vanilla extract');
	i.add(1, ' tsp orange zest','optional');
	i.add(340, 'g Granny Smith apples','peeled, cored and diced');
	i.add('Powdered sugar','for garnish');

}
m = new method('');
	m.add('Preheat oven to 177&deg;C. Grease and flour a 23cm round cake pan or square baking pan and set aside.<note-ref>Alternately, You can spray the pan with non-stick cooking spray, line the bottom with parchment and spray the paper again lightly for extra insurance.</note-ref>');
	m.add('Whisk the flour, baking powder, salt, cinnamon, nutmeg, ginger and cloves into a medium bowl.');
	m.add('in the bowl of a stand mixer fitted with the paddle attachment, beat the granulated sugar, brown sugar, eggs, butter, vanilla and orange zest on medium for 3 minutes.');
	m.add('Set the mixer to low and slowly add the flour mixture until just combined. With a rubber spatula, fold the apples into the batter. Spread into the prepared pan and smooth the top.');
	m.add('Bake for 35-40 minutes, until a toothpick comes out clean. Set aside to cool, dust with powdered sugar, cut into pieces and serve warm or at room temperature.');

n = new nutrition();
	n.energy.cals = 461;
	n.protein.g = 6;
	n.fat.g = 16;
	n.sfat.g = 9;
	n.carbs.g = 76;
	n.sugar.g = 49;
	n.fibre.g = 3;
	n.Fe.mg = 2;
	n.Na.mg = 270;
	n.K.mg = 250;
	n.Ca.mg = 81;
	n.vitA.IU = 555;
	n.vitC.mg = 4;
n.show();



