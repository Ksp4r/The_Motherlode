let recipeData = {
	"version": "4.0.0",
	"meal": [
		"Dessert",
		"Cake"
	],
	"diet": [
		"Vegetarian"
	],
	"style": [],
	"hero": [
		"Chocolate",
		"Vanilla",
		"Hazelnuts",
		"Raspberry"
	],
	"keyword": [
		"Slow Cooker"
	],
	"title": "Slow Cooker Chocolate Self-Saucing Pudding",
	"type": "Dessert"
};
{ let h = new header(`Slow Cooker Chocolate Self-Saucing Pudding`);
	h.add(`Grab your slow cooker—this Slow Cooker Chocolate Self-Saucing Pudding is the easiest (and yummiest) dessert going! My babes were very happy I had to test it... multiple times!
		 It's from my Slow Cooker Course where I help you prep a whole week's worth of healthy, budget-friendly meals in just 1 hour. 
		 Freezer dump bags? Tick. Cheaper shopping bill? Tick. Organised mum life? Triple tick!`);
}
{ let i = new info('Cook Time', `2 hr`);}
{ let i = new serving('Yield',12, `Cakes`);}

{ let i = new ingredient('Pudding:');
	i.add(125, 'g butter');
	i.add(1, ' cup Rapadura sugar');
	i.add(1.5, ' cups white spelt flour');
	i.add(2, ' tsp Baking Powder','heaped');
	i.add(1, ' Egg');
	i.add(1, ' cup Milk');
	i.add(3, ' tbsp raw cocoa powder');
	i.add(2, ' tsp vanilla paste');
	i.add(0.5, ' cup chopped Hazelnuts');
	i.add(1, ' Cup frozen raspberries');
	i.add(100, 'g dark chocolate');
}

{ let i = new ingredient('Toppings:');
	i.add(2, ' tbsp Rapadura sugar');
	i.add(1, ' tbsp raw cocoa powder');
	i.add(2, ' tbsp chopped hazelnuts');
	i.add(2.5, ' cups boiling water');
}

{ let m = new method();
	m.add('Boil the water and start melting the butter.');
	m.add('Add all the remaining ingredients except the nuts, berries and chocolate to the butter and stir until it comes together as a cake batter, then stir through the nuts, berries and chocolate.');
	m.add('Grease the slow cooker with butter and pour in the mixture, using a spatula to make the pudding flat and level.');
	m.add('Sprinkle the topping over the cake and, very very slowly, pour the hot water over the pudding.','Pour the water carefully over the middle of the pudding to avoid breaking the slow cooker.');
	m.add('Place a tea towel under the lid and cook for 2 hours on low, or until set in the middle.');
	m.add('Dust with icing sugar and serve high with ice cream and berries.');
}