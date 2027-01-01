const recipeData = {"title":"Caribbean Coco Flan","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Caribbean Coco Flan`,`Dessert`,``);

i = new info('Cook Time', '1 hr');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative', 'Everyday Gourmet');

i = new ingredient('');
	i.add(300, 'g sweetened condensed milk');
	i.add(270, 'ml coconut milk');
	i.add(230, 'ml milk');
	i.add(3, ' eggs');
	i.add(120, 'g desiccated coconut');
	i.add(1, ' tsp grated lemon zest');
	i.add(80, 'g sugar','for the caramel');


m = new method('');
m.add('Preheat the oven at 170&deg;C.');
m.add('With a bit of butter grease the sides of a rectangular cake tin (about 22cm x 8cm).');
m.add('In a large bowl beat the eggs as if to make an omelette and add the condensed milk, the coconut milk and the milk, mixing well.');
m.add('Add the lemon zest and the desiccated coconut. Mix well.');
m.add('Place the sugar in a small frying pan over medium heat and melt until light golden brown. Pour in the cake tin making sure it covers well the bottom of the tin. Pour in the egg and milk mixture.');
m.add('Place the cake tin in a baking dish with hot water (Bain Marie) and bake for about 35-45 minutes. Check that it is cooked by sticking a pointy knife into the centre of the flan. If the blade comes out clean it is cooked.');
m.add('Cool at room temperature then place in the fridge overnight. To demould, use a sharp knife to detach around the sides then turn the flan upside down on to a serving dish.');




