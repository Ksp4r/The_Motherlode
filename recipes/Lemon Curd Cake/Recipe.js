const recipeData = {"title":"Lemon Curd Cake","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian"],"hero":["Lemon"],"keyword":[]}

//Version 2.3.1






h = new header(`Lemon Curd Cake`,`Dessert`);
	h.add('My Lemon Curd Cake is a simple, easily made cake, which is certain to become one of your favourites. It has a sweet, crispy crust that perfectly contrasts, yet complements, the luscious richness of the creamy lemon curd filling. I don’t know many people who could resist that combination of flavour and texture! Enjoy on its own, or with some whipped cream for dessert. This delicious cake can also be made gluten-free.');

i = new info('Prep Time','20 min');

i = new info('Cook Time','30 min');

i = new info('Cool Time','2 hr');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Alexandra Cook');

i = new ingredient('Cake:');
	i.add(150, 'g plain flour','note 1');
	i.add(2, ' tsp baking powder');
	i.add(115, 'g caster sugar');
	i.add(60, 'g unsalted butter');
	i.add(1, ' large egg','lightly beaten, room temperature');
	i.add('icing sugar','for dusting');

i = new ingredient('Lemon Curd Filling:');
	i.add(120, 'ml lemon juice','strained');
	i.add(115, 'g caster sugar');
	i.add(1, ' large egg','lightly beaten');
	i.add(60, 'g unsalted butter','cubed');

m = new method('For the Cake:');
	m.add('Preheat oven to 180&deg;C. Grease and line the base and sides of a 17 cm spring-form tin with baking paper.');
	m.add('Add flour, sugar, butter and lightly beaten egg to the bowl of a food processor fitted with a steel blade. Pulse until the mixture just starts to come together. <note-ref>Don’t process until the mixture forms a ball of dough, you want it to still be a little crumbly.</note-ref>');
	m.add('Tip the mixture onto some cling wrap. Gently bring it together then divide the mixture and press &frac23; into the base of the prepared tin, reserving the remaining &frac13; for the topping. <note-ref>To be accurate, weigh the mixture.</note-ref>');

m = new method('Lemon Curd Filling:');
	m.add('Place all filling ingredients in a saucepan. <note-ref>See Note 2</note-ref>');
	m.add('Over a low heat, stir until the butter has melted and the curd thickens, just below boiling point. <note-ref>Don’t be tempted to use high heat to make the process quicker. You will end up with scrambled egg.</note-ref> Remove from heat.');
	
m = new method('Assemble & Bake:');
	m.add('Pour the hot lemon curd onto the cake base. As evenly as possible, crumble the remaining mixture over the top of the curd. <note-ref>It will spread a little during baking.</note-ref>');
	m.add('Bake until lightly golden brown. <note-ref>About 30 minutes.</note-ref>');
	m.add('Remove from the oven and cool completely in the pan. <note-ref>Gluten-free baked goods are often fragile, so it is important that the cake is cooled before removing from the tin.</note-ref>');
	m.add('Gently remove the side of the spring-form tin. Remove the baking paper, place the cake on a serving platter and dust the cake with icing sugar. Lemon Curd Tea Cake is lovely served on its own, with a dollop of cream or Vanilla Ice Cream.');
	
n = new notes();
	n.add('Our gluten-free flour blends contain either xanthan or guar gum to stabilise and provide structure to our recipes. Regular plain flour can be used if you do not require the recipe to be gluten-free. You can also make this recipe with self-raising flour and omit the baking powder.');
	n.add('The curd is very simple to make. This curd does not require a double boiler as many recipes do. However, it does mean that you must cook it over a low heat. When making curd, the sweetness can vary depending on the acidity of the fruit. Before adding to the cake, taste your curd. If you find it too tart, add a little extra sugar.');
	n.add('Like many gluten-free baking recipes, the cake is best on the day it is baked. However, it will keep for up to 3 days stored in the fridge in an airtight container. If you prefer to freeze it, allow it to cool completely, and then wrap it twice in clingfilm to ensure it doesn’t suffer from freezer burn. The cake can be frozen for up to 2 months.');
	
n = new nutrition();
	n.energy.cals = 360;
	n.carbs.g = 50;
	n.protein.g = 4;
	n.fat.g = 18;
	n.sfat.g = 10;
	n.chol.mg = 103;
	n.Na.mg = 27;
	n.K.mg = 184;
	n.fibre.g = 2;
	n.sugar.g = 35;
	n.Ca.mg = 87;
	n.Fe.mg = 1;
n.show();


