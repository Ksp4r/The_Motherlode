const recipeData = {"title":"Apple Bundt Cake","version":"3.0.0","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian"],"hero":["Apple"],"keyword":[]}

//Version 3.0.0






h = new header(`Apple Bundt Cake`,`Dessert`);
	h.add('Apple Bundt Cake is a made-from-scratch cake filled with tart apples and toppedwith a buttery caramel glaze.');

i = new info('Prep Time', '15 min');

i = new info('Cook Time', '1 hr 10 min');

i = new serving('Yield', 12 ,'Slices');

i = new info('Derivative','I Am Baker');

{let i = new ingredient('Cake:');
	i.add(400, 'g granulated sugar');
	i.add(1.5, ' cups vegetable oil');
	i.add(2, ' tsp vanilla extract');
	i.add(3, ' large eggs','room temperature');
	i.add(375, 'g plain flour');
	i.add(1, ' tsp baking soda');
	i.add(1, ' tsp ground cinnamon');
	i.add(1, ' tsp cooking salt');
	i.add(3, ' medium Granny Smith apples','peeled, cored and diced');

i = new ingredient('Caramel Glaze:');
	i.add(113, 'g unsalted butter');
	i.add(2, ' tsp heavy cream','room temperature');
	i.add(0.5, ' cup light brown sugar','packed');
	i.add(1, ' tsp vanilla extract');

}
m = new method('Cake:');
	m.add('Preheat the oven to 165&deg;C. Lightly spray a 23cm bundt pan with cooking spray. Set aside.');
	m.add('In a large bowl, using a hand mixer on medium speed, beat the sugar, oil, vanilla, and eggs until combined.');
	m.add('In a separate bowl whisk together the flour, baking soda, cinnamon, and salt.');
	m.add('Add the dry ingredients to the wet ingredients and blend until just combined.');
	m.add('Gently fold in the diced apples by hand until just combined.');
	m.add('Pour the cake batter into the prepared bundt pan.');
	m.add('Bake for 55-70 minutes or until an inserted toothpick comes out clean.');
	m.add('Allow to cool for about 15-20 minutes in the pan and then invert it onto a wire rack. While the cake is cooling, prepare the caramel glaze.');

m = new method('Caramel Glaze:');
	m.add('In a small saucepan over medium heat, bring the butter, heavy cream, and brown sugar to a gentle boil, stirring occassionall until the sugar is dissolved.');
	m.add('Remove the pan from heat, and add vanilla. Stir to combine.');
	m.add('Allow the caramel glaze to sit for 5-10 minutes to thicken.');
	m.add('Drizzle over the warm cake and serve.');


