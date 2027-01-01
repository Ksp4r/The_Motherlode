const recipeData = {"title":"Apple Cream Cheese Bars","version":"2.3.1","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Apple"],"keyword":[]}

//Version 2.3.1






h = new header(`Apple Cream Cheese Bars`,`Dessert`);
	h.add('Apple Cream Cheese Bars are dessert bars full of sweetened apples and a cream cheese layer, topped and baked with oatmeal crumble and drizzled with caramel sauce.');

i = new info('Prep Time','30 min');

i = new info('Cook Time', '1 hr 5 min');

i = new serving('Yield', 12, 'Serves');

i = new info('Derivative','I Am Baker');

i = new ingredient('Crust:');
	i.add(375, 'g plain flour');
	i.add(400, 'g brown sugar','packed');
	i.add(80, 'g quick-cooking oats');
	i.add(2, ' tsp ground cinnamon');
	i.add(0.5, ' tsp baking powder');
	i.add(0.5, ' tsp baking soda');
	i.add(340, 'g unsalted butter','melted');

i = new ingredient('Cream Cheese Mixture:');
	i.add(450, 'g cream cheese','room temperature');
	i.add(100, 'g granulated sugar');
	i.add(1, ' tsp vanilla extract');
	i.add(2, ' large eggs','room temperature');

i = new ingredient('Apple Mixture:');
	i.add(4, ' large Granny Smith apples','peeled, cored and thinly sliced');
	i.add(2, ' tbsp plain flour');
	i.add(2, ' tbsp light brown sugar','packed');
	i.add(1, ' tsp ground cinnamon');
	i.add('Caramel topping','to serve');

m = new method('Bake the Crust:');
	m.add('Preheat the oven to 175&deg;C. Spray a 22.5 x 12.5cm baking dish with non-stick spray and set aside.');
	m.add('In a large bowl, combine flour, brown sugar, oats, cinnamon, baking powder, and baking soda.');
	m.add('Pour melted butter over the mixture and mix together until crumbly.');
	m.add('Measure out 2 cups of the mixture, and set aside to reserve for topping.');
	m.add('Pour the remaining mixture into the prepared baking dish. Press firmly to the bottom of the pan.');
	m.add('Bake 18-20 minutes, or until golden brown.');

m = new method('Make the Cream cheese mixture:');
	m.add('In a large bowl, add cream cheese, sugar, and vanilla. Mix with a hand mixer on medium speed until smooth and creamy.');
	m.add('With the mixer on low, add the eggs, one at a time, until fully incorporated into the mixture. Set aside.');

m = new method('Make the Apple mixture:');
	m.add('In a large bowl, combine apples, flour, brown sugar, and cinnamon.');

m = new method('Assemble:');
	m.add('Arrange the apple mixture evenly on top of the cooked crust.');
	m.add('Spread cream cheese mixture evenly over the top of the apples.');
	m.add('Crumble the reserved oat mixture over the top. Bake for 40-45 minutes, or until golden brown.');
	m.add('Let come to room temperature before placing in the refrigerator to chill.');
	m.add('Drizzle with caramel topping when you are ready to serve.');


