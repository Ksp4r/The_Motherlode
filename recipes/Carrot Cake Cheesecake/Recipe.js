const recipeData = {"title":"Carrot Cake Cheesecake","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Carrot Cake Cheesecake`,`Dessert`,`his orange-scented carrot cake cheesecake has a wonderfully moist and flavorful carrot cake shell which holds the creamy cheesecake portion. The swirl effect of dollops of cheesecake batter is a fun and festive way to round out this rich dessert.`);

i = new info('Prep Time', '25 min');
i = new info('Cook Time', '9 hrs');
i = new serving('Yield', 16, 'serves');
i = new info('Derivative', 'Karen Rankin');

i = new ingredient('Cheesecake Batter:');
	i.add(450, 'g reduced-fat cream cheese<note-ref>, softened</note-ref>');
	i.add(0.5, ' cup sugar');
	i.add(0.5, ' cup sour cream');
	i.add(2, ' large eggs');
	i.add(1, ' tbsp grated orange zest');
	i.add(1.5, ' tsp plain flour');
	i.add(1, ' tsp vanilla extract');
i = new ingredient('Carrot Cake Batter:');
	i.add(1.5, ' cups carrot<note-ref>, shredded, packed</note-ref>');
	i.add(2, ' tbsp + &frac12; cup light brown sugar<note-ref>, divided</note-ref>');
	i.add(1.25, ' cups white whole-wheat flour');
	i.add(1, ' tsp ground cinnamon');
	i.add(0.5, ' tsp baking powder');
	i.add(0.5, ' tsp baking soda');
	i.add(0.25, ' tsp ground ginger');
	i.add(0.25, ' tsp salt');
	i.add(1, ' cup unsweetened applesauce');
	i.add(1/3, ' cup sugar');
	i.add(2, ' large eggs');
	i.add(1, ' tbsp grated orange zest');
	i.add(1, ' tsp vanilla extract');
	i.add(1, ' cup toasted pecan<note-ref>, chopped</note-ref>');


m = new method('');
	m.add('Preheat oven to 180&deg;C. Coat a 23cm springform pan with cooking spray.');
m = new method('To prepare cheesecake batter:');
	m.add('Combine cream cheese, sugar, sour cream, eggs, orange zest, flour and vanilla in a medium bowl. ');
	m.add('Beat with an electric mixer on medium for 1-2 minutes until completely smooth, stopping to scrape down sides as needed. Set aside.');

	m = new method('To prepare carrot cake batter:');
	m.add('Toss carrots and 2 tbsp brown sugar together in a medium bowl. Transfer to a fine-mesh strainer, place over the bowl and drain for 10 minutes. discard excess liquid.');
	m.add('Meanwhile, whisk flour, cinnamon, baking soda, baking powder, salt and ginger together in a medium bowl. Whisk applesauce, sugar, eggs, orange zest, vanilla and the remaining &frac12; cup brown sugar together in a separate bowl. Add the applesauce mixture to the flour mixture and whisk until blended. Stir in the drained carrots.');
	m.add('Pour 1&frac12; cups of the carrot cake batter into the prepared pan, smoothing to make an even layer. Dollop on one-third of the cheesecake batter (do not swirl). Pour the remaining carrot cake batter over the dollops, smoothing gently to create an even layer. Pour the remaining cheesecake batter over the the top to completely cover the carrot cake batter, spreading gently with an offset spatula, if needed.');
	m.add('Place the cake pan on a rimmed baking sheet. Bake for 55-65 minutes until almost set (center will jiggle slightly), tenting with foil after 45 minutes if needed to prevent overbrowning. Place on a wire rack and set aside for 1&frac12; hours to cool completely. Cover loosely with foil and refrigerate for at least 8 hours or overnight. Sprinkle the outside edges of the cheesecake with pecans before serving.');

n = new nutrition();
	n.energy.cals = 269;
	n.protein.g = 6;
	n.fat.g = 14;
	n.carbs.g = 32;
n.show();



