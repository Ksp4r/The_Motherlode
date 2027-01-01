const recipeData = {"title":"Baklava Cheesecake","version":"3.0.0","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian"],"hero":["Walnut","Almond","Pistachio","Cinnamon","Honey"],"keyword":[]}

//Version 3.0.0






h = new header(`Baklava Cheesecake`,`Dessert`);
	h.add('The easiest way to make a Cheesecake Baklava. With crispy baked phyllo, mixed into a cake base with nuts and soaked in a thick honey syrup. Topped with a quick no-bake cream on top!');

i = new info('Prep Time','30 min');

i = new info('Cook Time', '1 hr 40 min');

i = new serving('Yield',24, 'Slices');

i = new info('Derivative','Real Greek Recipes');

{let i = new ingredient('Baklava Base:');
	i.add(450, 'g phyllo pastry','thawed');
	i.add(6, ' large eggs');
	i.add(200, 'g sugar');
	i.add(200, 'g almonds');
	i.add(200, 'g walnuts');
	i.add(50, 'g pistachios');
	i.add(1, ' tbsp ground cinnamon');
	i.add(1, ' tbsp ground cloves');
	i.add(150, 'g Greek yoghurt');
	i.add(1, ' tsp baking soda');
	i.add(150, 'g butter','melted');
i = new ingredient('Topping:');
	i.add(2, ' tbsp almonds');
	i.add(2, ' tbsp walnuts');
	i.add(1, ' tbsp pistachios');
	i.add(1, ' tsp ground cinnamon');
i = new ingredient('Syrup:');
	i.add(800, 'g sugar');
	i.add(800, 'ml water');
	i.add(5, ' tbsp honey');
	i.add(2, ' tbsp fresh lemon juice');
	i.add(1, ' stick cinnamon');
i = new ingredient('Cream:');
	i.add(330, 'ml thickened cream','35% fat');
	i.add(800, 'g cream cheese');
	i.add(75, 'g icing sugar');
	i.add(2, ' tbsp honey');
	i.add(1, ' tsp fresh lemon juice');

}

m = new method('Syrup:');
	m.add('First, make the syrup so it will be at room temperature when it’s time to pour it on the Baklava.');
	m.add('Add all of the ingredients for the syrup in a cooking pot and heat over high heat. Once it starts to boil, reduce heat to medium and simmer for about 8-10 minutes until sugar dissolves completely and it gets to a syrupy consistency. Remove from heat and set aside, then move on to the base.');

m = new method('Base:');
	m.add('Preheat oven to 170&deg;C. Remove phyllo from its package and cut it in half. Then cut into small 2cm pieces.');
	m.add('Place in 26 x 36cm pan and toss and stir it a bit with your hands so most pieces separate from each other.');
	m.add('Bake the phyllo for about 45 minutes. Every 10 minutes of baking remove the pan from the oven and toss and flip the phyllo so it will get a golden brown color and crispy all over. Remove from the oven and set aside to cool.');
	m.add('Add the egg whites into the bowl of your electric mixer, and with the whisk attachment on, start beating over medium-high speed. Once they start to get foamy start adding half the amount of sugar (100g) slowly. Keep beating until a thick meringue with stiff picks forms. Transfer into a bowl and set aside.');
	m.add('Add the egg yolks into the bowl of your electric mixer, and with the whisk attachment on, start beating over medium-high speed. Start adding the remaining half of the sugar into the eggs. Keep beating until the mixture gets really foamy and thickened.');
	m.add('Add the almonds, walnuts, pistachios, cinnamon, and cloves in a blender or food processor and blend until nuts look finely chopped but not too powdery.');
	m.add('In a large mixing bowl whisk together the Greek yogurt and baking soda. Then stir in the egg yolks mixture using a pastry spatula.');
	m.add('Once the mixture looks fully combined, start incorporating the meringue in it as well. By adding spoonfuls and stirring gently.');
	m.add('Then start adding handfuls of the baked phyllo into the batter stirring well after each handful. Crumble 2-3 handfuls of the phyllo with your hands, to help the mixture combine even better.');
	m.add('Once all the phyllo is incorporated into the batter, stir in the nut mixture and the melted butter.');
	m.add('Transfer the Baklava batter into an oil greased 26 x 36cm pan and bake for about 30 minutes. Or until it gets deep golden brownish on top and when you prick its center with a knife, the knife comes out clean.');
	m.add('Pour the syrup over the Baklava right as you take it out of the oven. Then set aside and let the Baklava absorb all of the syrup and cool down to room temperature.');
	m.add('Once the Baklava has cooled down to room temperature, start making the cream.');

m = new method('Cream:');
	m.add('Add the heavy cream into a large bowl or in the bowl of your electric mixer and with the whisk attachment on, beat over medium-high speed until it gets really thick. Then set aside.');
	m.add('Add the cream cheese, icing sugar, honey, and lemon juice into a large bowl or in the bowl of your electric mixer. With the whisk attachment on, beat over medium-high speed until softened and creamy.');
	m.add('Gently incorporate the whipped cream into the creamed cheese either using the electric mixer on low speed, or a hand whisk. Then spread the cream cheese evenly over the Baklava. Refrigerate for at least 8 hours for the cream to set. Or ideally overnight.');

m = new method('Topping:');
	m.add('Place all of the ingredients for the topping in a blender and blend finely. Sprinkle over the Baklava Cheesecake. Cut into 12 large square pieces and serve or cut each square in half into triangles to get 24 smaller pieces.');

n = new notes();
	n.phyllo();
	
n = new nutrition();
	n.serve = '1 slice';
	n.energy.cals = 549;
	n.protein.g = 8;
	n.fat.g = 35;
	n.sfat.g = 14;
	n.chol.mg = 116;
	n.carbs.g = 56;
	n.sugar.g = 52;
	n.fibre.g = 2;
	n.Fe.mg = 1;
	n.Na.mg = 226;
	n.K.mg = 213;
	n.Ca.mg = 99;
	n.vitA.IU = 890;
	n.vitC.mg = 1;
n.show();
	


