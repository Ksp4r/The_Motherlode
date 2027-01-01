const recipeData = {"title":"Red Velvet Cake","version":"2.4.0","type":"Dessert","meal":["Dessert","Cake"],"style":["American"],"diet":["Vegetarian","Nut Free"],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Red Velvet Cake`,`Dessert`);
	h.add('The classic, iconic Red Velvet Cake! The sponge is soft and velvety, true to it’s name, with a buttery flavour, moist with a hint of chocolate, vanilla and tang from buttermilk.');

i = new info('Style','American');

i = new info('Prep Time','30');

i = new info('Cook Time','25 min');

i = new serving('Yield', 12, 'Slices');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('Dry Ingredients:');
	i.add(400, 'g plain cake flour','note 1');
	i.add(10, 'g cocoa powder','unsweetened');
	i.add(5, 'g bi-carb soda','note 2');
	i.add(1, ' pinch salt');

i = new ingredient('Wet Ingredients:');
	i.add(115, 'g unsalted butter','softened');
	i.add(330, 'g caster sugar','note 3');
	i.add(2, ' large eggs','room temperature, note 4');
	i.add(250, 'ml vegetable oil');
	i.add(1, ' tsp white vinegar');
	i.add(2, ' tsp vanilla extract');
	i.add(250, 'ml buttermilk','room temperature, note 5');
	i.add(2.5, ' tbsp red food colouring');

i = new ingredient('Frosting: ','(Note 8)');
	i.add(400, 'g Philadelphia cream cheese','softened, but not too soft');
	i.add(115, 'g unsalted butter','softened, but not too soft');
	i.add(1.5, ' tsp vanilla extract');
	i.add(450, 'g icing sugar','note 3');

m = new method();
	m.add('Preheat the oven to 180&deg;C. <note-ref> All oven types.</note-ref> Butter 2 x 21cm round cake pans and dust with cocoa powder.');
	m.add('Sift the Dry Ingredients into a bowl and whisk to combine.');
	m.add('Place butter and sugar in a bowl and beat with electric beater, or in a stand mixer with a paddle attachment, until smooth and well combined.');
	m.add('Add eggs, one at a time, beating in between to combine. <note-ref>At first it will look curdled – keep beating until it’s smooth.</note-ref>');
	m.add('Add vegetable oil, vinegar, vanilla, buttermilk and red food colouring. Beat until combined and smooth. <note-ref>Don’t worry if the batter separates slightly because of the oil, it will come together when the flour is added.</note-ref>');
	m.add('Add Dry Ingredients. Beat until just combined. <note-ref>some small lumps are ok, that’s better than over mixing.</note-ref>');
	m.add('Divide batter between cake pans. Bake for 25 – 30 minutes on the same shelf, or until a toothpick inserted into the centre comes out clean. <note-ref>Note 6.</note-ref>');
	m.add('Rest for 10 minutes in the pan then turn out onto a cooling rack and allow to cool.');

m = new method('For the Frosting:')
	m.add('Beat together cream cheese, butter and vanilla for 3 minutes. <note-ref>This makes it really smooth and changes from yellow to almost white.</note-ref> Add icing sugar and beat for 2 minutes or until frosting is light and fluffy to your taste. <note-ref>If your frosting seems too runny (depends on quality of cream cheese, and if the cream cheese was too soft), just add more icing sugar.</note-ref>');
	m.add('Cut the top off the cake using a serrated knife to make the layers neat.');
	m.add('Spread one cake with 1&frac12; cups of frosting. Top with the other cake. Spread top and sides with remaining frosting.');
	m.add('Optional: Crumble offcuts and use to decorate the top rim and base of the cake.');

n = new notes();
	n.add('Cake flour is lighter and has a lower protein content that all purpose / plain flour. It produces cakes with a very soft crumble and minimal “bounciness”, like what you get from posh bakeries.');
		n.write('If you can’t find cake flour, measure out 340g plain flour into a bowl, then add 60g of cornflour.');
		n.write('This recipe will work just fine if you make this with just plain flour. The cake just won’t be quite as tender. Still delicious though!')
	n.add('Bi-carb soda cannot be substituted with baking powder in this recipe.');
	n.add('As a substitute for caster sugar, normal white sugar will work just fine. It’s just that caster sugar blends in easier, faster and better.');
		n.write('For icing sugar, either soft or pure will work here. I usually use soft because it’s a pantry staple and less sifting required!');
	n.eggs();
	n.add('For most baking recipes, buttermilk can be '+lnk('Buttermilk','Homemade.')+' But for this recipe, it does not work quite as well so please use store bought if you can!');
	n.add('This recipe can be made in one cake pan (but 2 cake pans is better/easier). Just pour batter into one cake pan and bake for around 45 minutes in total, maybe even 1 hour, but you must cover with FOIL at around 30 minutes, otherwise the top may get too brown. Use a skewer to test if the inside is baked. Then cut cake in half.');
		n.write('This also makes 22 standard cupcakes. Divide between paper patty lined muffin tins. Bake 25 minutes or until skewer comes out clean.');
	n.add('A few readers had a problem where the base of the cake was oily once removed from the pan. To ensure this does not happen, ensure the batter is beaten well after each ingredient is added.');
	n.add('Frosting should be soft and fluffy, but spreadable and able to hold it’s form if piped. Ensure the butter and cream cheese are just soft enough to whip smooth, but not extremely soft (eg left out on hot summer day). If your frosting is too runny, refrigerate for 15 to 30 minutes, then beat again to fluff up. Or add more icing sugar.');


