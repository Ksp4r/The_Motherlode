const recipeData = {"title":"Carrot Cake with Cream Cheese Frosting","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






h = new header(`Carrot Cake with Cream Cheese Frosting`,`Dessert`,``);

i = new info('Prep Time', '20 min');

i = new info('Cook Time', '1 hr');

i = new serving('Yield', 12, 'Serves');

i = new info('Derivative', 'Amamnda Rettke');

i = new ingredient('Carrot Cake:');
	i.add(400, 'g sugar');
	i.add(1.25, ' cups vegetable oil');
	i.add(1, ' tsp vanilla extract');
	i.add(3, ' large eggs<note-ref>, room temperature');
	i.add(352, 'g plain flour');
	i.add(2, ' tsp ground cinnamon');
	i.add(0.25, ' tsp ground nutmeg');
	i.add(2, ' tsp baking soda');
	i.add(1.5, ' tsp cooking salt');
	i.add(1, ' cup raisins');
	i.add(1, ' cup walnuts<note-ref>, roughly chopped');
	i.add(2.25, ' cups carrot<note-ref>, finely grated');
	i.add(0.5, ' cup pineapple<note-ref>, drained from can or freshly diced');
i = new ingredient('Cream Cheese Frosting:');
	i.add(225, 'g cream cheese<note-ref>, softened</note-ref>');
	i.add(113, 'g butter<note-ref>, room temperature</note-ref>');
	i.add(1, ' tsp vanilla extract');
	i.add(512, 'g caster sugar');


m = new method('Carrot Cake:');
	m.add('Preheat oven to 180&deg;C. Prepare two 20cm round baking pans. (You can also use three 17.5cm round cake pans.) Generously butter the pans or spray each with baking spray.');
	m.add('In the bowl of a stand mixer, beat the sugar, oil, vanilla, and eggs until light yellow, about 3 minutes.');
	m.add('In a separate bowl sift together flour, cinnamon, nutmeg, baking soda, and salt.<note-ref> Double sifting is recommended</note-ref>');
	m.add('With the mixer on low speed, slowly and gently add in the dry ingredients. Mix until just combined. Remove bowl from mixer and fold in the raisins, nuts, carrots, and pineapple.<note-ref>, Note 1</note-ref>');
	m.add('Divide the batter equally between the pans. Bake for 55-60 minutes or until a toothpick comes out mostly clean.<note-ref> A few crumbs are what you want for a moist cake.</note-ref>');
	m.add('Allow the cakes to cool completely on a wire rack.');

m = new method('Cream Cheese Frosting:');
	m.add('Place butter, cream cheese, and vanilla into mixer and blend for 1-2 minutes on medium until fully incorporated. ');
	m.add('Add caster sugar, one cup at a time, until the frosting is light and creamy. Whip cream cheese frosting for 3-5 minutes or until light and fluffy. ');
	m.add('Frost the cooled cake with the cream cheese frosting.');

n = new notes();
	n.add('Once you have added the flour to the wet ingredients you want to be very gentle with the batter. I recommend removing the bowl from the stand mixer and mix all dry ingredients in by hand.');
	n.add('One way to make this cake AMAZING (and for the 21+ crowd) is to plump up your raisins in rum or brandy.');
	n.add('Allow the cakes to cool completely before assembling the cake. I like to use a chilled cake for assembly and room-temperature frosting. You may need to level your cake prior to assembly.');
	n.add('If you do not want to add pineapple, you can add &frac14; more oil and omit the pineapple. ');
	n.add('This cream cheese frosting is amazing for a few reasons. First, it’s amazingly sweet AND you can pipe with it. If you do not want to pipe out 67 rosettes, you can simply spread it over the cake in glorious swoops.');
	n.add('If you chose to decorate a carrot cake with cream cheese frosting, it should be stored in the refrigerator. Refrigeration can dry out baked goods, but cream cheese frosting does need to be refrigerated. It will last 2-3 days.');
	n.add('This works great in a 22.5 x 32.5cm pan. Bake at 180&deg;C for 36-42 minutes. The cake is done when it no longer appears wet on top or when an inserted toothpick is removed with crumbs, but no wet batter.');



