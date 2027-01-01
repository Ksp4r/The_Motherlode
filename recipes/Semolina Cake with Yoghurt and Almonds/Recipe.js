const recipeData = {"title":"Semolina Cake with Yoghurt and Almonds","version":"3.0.0","type":"Dessert","meal":["Dessert","Cake"],"style":["Greek"],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






{let h = new header(`Semolina Cake with Yoghurt and Almonds`);
	h.add(`A very light and feathery Semolina Cake with yogurt and lots of raw almonds. With a refined flavor of cinnamon and mahlep and just a hint of lemon acidity from the light syrup. This cake is absolutely scrumptious!`);
}

{let i = new info('Style');}

{let i = new info('Prep Time','10 min');}

{let i = new info('Cook Time','25 min');}

{let s = new serving('Yield', 12, 'Serves');}

{let i = new info('Derivative',`Real Greek Recipes`);}

{let i = new ingredient('Cake:');
	i.add(4, 'eggs','yolks carefully separated');
	i.add(250, 'g sugar');
	i.add(325, 'g fine semolina');
	i.add(250, 'g raw almonds','finely chopped');
	i.add(325, 'g yoghurt','preferably Greek strained, full fat');
	i.add(1, ' tsp baking soda');
	i.add(1, ' tsp ground cinnamon');
	i.add(1, ' tsp ground mahleb','or ground nutmeg');
	i.add(25, 'ml brandy / scotch');
i = new ingredient('Syrup:');
	i.add(250, 'g sugar');
	i.add(200, 'g water');
	i.add(1, ' tbsp lemon juice');
i = new ingredient('Topping:');
	i.add(40, 'g almonds','finely ground');
	i.add(0.5, ' tsp ground cinnamon');
}

{let m = new method();
	m.add(`Place the egg whites in the bowl of an electric mixer and, with the whisk attachment, start beating on medium-high.`);
	m.add(`Once the egg whites start to become foamy, slowly add half the sugar, one spoonfull at a time, until incorporated. Keep beating until a thick meringue forms that won't drop from the spoon. <note-ref>Note 1.</note-ref>`);
	m.add(`Set the meringue aside and start beating the egg yolks over medium-high speed. Slowly add the remaining sugar until the mixture gets really thick and foamy. Reduce the speed to medium and slowly incorporate the yoghurt into the mixture.`);
	m.add(`Preheat the oven to 180&deg;C.`);
	m.add(`In a small bowl, mix together the brandy, ground cinnamon, mahleb and baking soda, then pour the mixture into the yolk mixture.`);
	m.add(`While the batter is still beating, incorporate the semolina, in batches. Turn off the mixer and, with a pastry spatula, incorporate the almonds into the batter.`);
	m.add(`Very gently, in batches, incorporate the meringue into the batter slowly, ensuring it stays foamy.`);
	m.add(`Grease a pan or baking dish with butter or oil and place the batter inside. Bake for 25 minutes until deep golden on top or until a knife inserted into the center comes out clean.`);
	m.add(`Let the cake sit at room temperature for about 1 hour, then begin making the syrup.`);
m = new method('Make the Syrup:');
	m.add(`Place all of the syrup ingredients in a cooking pot and bring to a boil over high heat.`, 10);
	m.add(`Reduce the heat to medium and simmer for 5 minutes until the sugar dissolves.`);
	m.add(`Cut the cake into full-serve squares or half-serve triangles, then pour the hot syrup over the cake.`);
	m.add(`Mix together the topping ingredients and sprinkle evenly on top.`);
}

{let n = new notes();
	n.add(`The egg whites will curdle if the sugar is added too quickly, or all at once. This is why the sugar is added slowly, after the whites start to thicken.`);
	n.add(`No need to regrigerate this cake. It can be stored at room temperature for up to a week. If you prefer a cold cake, let it cool down completely before refrigerating.`);
}

{let n = new nutrition();
	n.energy.cals = 441;
	n.carbs.g = 68;
	n.protein.g = 11;
	n.fat.g = 15;
	n.sfat.g = 2;
	n.chol.mg = 58;
	n.Na.mg = 126;
	n.K.mg = 283;
	n.fibre.g = 4;
	n.sugar.g = 44;
	n.vitA.IU = 106;
	n.vitC.mg = 1;
	n.Ca.mg = 111;
	n.Fe.mg = 2;
	n.show();
}


