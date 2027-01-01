const recipeData = {"title":"Peanut Butter Banana Cake","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






<script src="../js/Recipe.js">>
	
h = new header(`Peanut Butter Banana Cake`,`Dessert`,`Damn good grain free peanut butter banana cake filled with mini chocolate chips and topped with a luscious fluffy peanut butter frosting. This incredible gluten free peanut butter banana cake recipe is easy to make and perfect for Valentine’s Day, birthdays and special occasions!`);

i = new info('Prep Time', '1, ' hr');

i = new info('Cook Time', '30 min');

i = new serving('Yield', 16, 'Serves');

i = new info('Derivative','Ambitious Kitchen');

i = new ingredient('');

i = new ingredient('Wet Ingredients:');
	i.add(1.25, ' cup bananas<note-ref>, very overripe, mashed</note-ref>');
	i.add(4, ' large eggs<note-ref>, room temperature</note-ref>');
	i.add(0.75, ' cup maple syrup');
	i.add(0.75, ' cup creamy peanut butter');
	i.add(2, ' tsp vanilla extract');

i = new ingredient('Dry Ingredients:');
	i.add(2, ' cups super fine blanched almond flour<note-ref>, packed</note-ref>');
	i.add(0.5, ' cup  coconut flour<note-ref>, do not pack</note-ref>');
	i.add(1, ' tsp bicarb soda');
	i.add(0.5, ' tsp salt');
	i.add(1, ' cup mini chocolate chips<note-ref>, dairy free if desired</note-ref>');

i = new ingredient('Frosting:');
	i.add(0.5, ' cup butter<note-ref>, room temperature, sub vegan butter</note-ref>');
	i.add(0.5, ' cup creamy peanut butter');
	i.add(2, ' cups icing sugar');
	i.add(1, ' tsp vanilla');
	i.add(3, ' tbsp unsweetened almond milk<note-ref>, or milk of choice, makes frosting creamy</note-ref>');

i = new ingredient('Garnish:');
	i.add('Mini chocolate chips');

m = new method('');
	m.add('Preheat oven to 175&deg;C. Line the bottom of three 15cm round cake pans or two 20cm round cake pans with baking paper rounds. Spray baking paper and sides of pan with nonstick cooking spray. <note-ref>You need baking paper or the cake is likely to stick. Please do not forget.</note-ref>');
	m.add('In a large bowl, whisk together mashed bananas, eggs, maple syrup, peanut butter and vanilla extract until smooth.');
	m.add('In a large bowl, whisk the almond flour, coconut flour, bicarb soda and salt together. Set aside. Add dry ingredients to wet ingredients and mix with a wooden spoon until well combined. Fold in mini chocolate chips.');
	m.add('Divide batter evenly between pans and spread out with a spatula to smooth the tops. Bake for 20-30 minutes if using two 20cm pans and 25-35 minutes for three 15cm pans. Cakes are done when a tester comes out clean or with just a few crumbs attached. Allow cake to cool completely before frosting or removing from the pans. The cake should be room temperature or cold when you frost it. This is very important. Cakes can be made a day ahead and stored in the fridge if you’d like.');
	m.add('Make your frosting: In the bowl of an electric mixer, add the softened butter and peanut butter and whip on high until light and fluffy. Add powdered sugar, vanilla and almond milk. Beat slow at first, then increase speed to high and beat for approximately two minutes. Frosting should be nice and creamy, if you want it extra creamy, add another tablespoon of almond milk and beat again.');

m = new method('Now it’s time to frost the cake:');
	m.add('Place about 1-2 tablespoons down onto the cake stand and spread out. Invert 1 cake onto the cake stand, add about &frac12; heaping cup frosting between each layer.');
	m.add('Repeat with each cake, then frost the top and sides of the cake with the remaining frosting.');

n = new notes();
	n.add('If you’d like, you can do a crumb coat for the frosting first <note-ref>(to avoid crumbs in the frosting)</note-ref> by doing the following:');
	n.sub('Frost the layers as you normally would and then coat the outside of the cake with a very thin layer of frosting and place in fridge for 10-15 minutes before you finish frosting. This is so that the crumbs stick to this layer of frosting and not your main layer.');
	n.add('Cake will stay good for 5-7 days in the fridge, and should be covered to ensure freshness.');
	>



