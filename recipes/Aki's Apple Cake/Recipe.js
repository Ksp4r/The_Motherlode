const recipeData = {"title":"Aki's Apple Cake","version":"2.3.1","type":"Dessert","meal":["Dessert","Cake"],"style":[],"diet":["Vegetarian"],"hero":["Apple"],"keyword":[]}

//Version 2.3.1





base = 8;

new header(`Aki's Apple Cake`);

i = new info('Prep Time', '20 min');

i = new info('Cook Time', '1 hr 10 min');

i = new serving('Yield', 8, 'Slices');

i = new info('Derivative', `Aki's Kitchen`);

i = new ingredient('Cake:');
	i.add(180, 'ml olive oil');
	i.add(80, 'ml orange juice');
	i.add(480, 'g sugar');
	i.add(4, ' eggs<note-ref>, medium</note-ref>');
	i.add(400, 'g plain flour');
	i.add(1, ' tbsp baking powder');
	i.add(1, ' tsp salt');
i = new ingredient('Apple Filling:');
	i.add(1000, 'g apples<note-ref>, any kind</note-ref>');
	i.add(1, ' tbsp ground cinnamon');
	i.add(0.25, ' tsp cloves');
	i.add(50, 'g sugar');
	i.add(1, ' tsp vanilla extract');
	i.add(100, 'g walnuts<note-ref>, coarsely chopped</note-ref>');


m = new method('For the Apple Filling:');
m.add('Peel the apples and remove the core and seeds. Roughly chop them into bigger and smaller pieces, so you can have different textures in the cake.');
m.add('Transfer to a bowl and add the cinnamon, cloves, sugar, walnuts and vanilla. Mix and set aside until needed.');

m = new method(`For the Cake:`);
m.add(`Preheat oven to 180&deg;C. Grease and flour a round 26 cm bundt pan or a cake pan with a whole in the middle.`);
m.add(`In a bowl, add the olive oil, orange juice and sugar. Whisk until the sugar has completely dissolved. Add the eggs and whisk to incorporate.`);
m.add(`In a separate bowl, combine the flour, baking powder and salt. Add the flour mixture to the egg mixture and whisk until all of the ingredients are completely combined.`);
m.add(`Add ${frac(1,3)} of the cake batter to the pan and add ${frac(1,2)} of the apple filling over it. <note-ref>The apple mixture may seem like a lot in the pan, but the batter will rise and envelop it while baking.</note-ref>`);
m.add(`Cover with another ${frac(1,3)} of the batter, add the rest of the filling on top, then finish with the remaining batter.`);
m.add(`Bang the cake pan on a hard surface to help the batter fill in the gaps between the apples and smooth the surface with a spatula.`);
m.add(`Bake for 60-70 minutes on the highest rack in the oven.`);
m.add(`When ready, remove from oven and allow to cool. To serve, dust with icing sugar, cut in to pieces and add 2 mint leaves to each serving!`);

n = new nutrition();
n.serve = '1 slice';
n.energy.cals = 687;
n.protein.g = 9.4;
n.fat.g = 28;
n.sfat.g = 4.7;
n.carbs.g = 97;
n.sugar.g = 64;
n.fibre.g = 3.5;
n.Na.mg = 880;
n.show();


