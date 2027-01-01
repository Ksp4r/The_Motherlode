const recipeData = {"title":"Coconut Crepes","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":["Keto"],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Coconut Crepes`,`Dessert`,`These are a nice Sunday brunch option when you feel like something a little different. You can omit the nativia and add a little pinch of salt to make them savory and serve with mushrooms, onion and garlic.`);

i = new info('Derivative', 'Deborah Murtagh');

i = new ingredient('');
i.add(2, ' tbsp coconut flour');
i.add(1, ' egg');
i.add(2, ' egg whites');
i.add(1, ' tsp nativia');
i.add(2/3, ' tsp cinnamon');
i.add(0.5, ' tsp vanilla extract<note-ref>, optional');
i.add(1, ' tsp coconut oil');
i.add(1, ' cup raspberries');
i.add(2, ' tbsp greek yoghurt');

m = new method('');
m.add('Place your coconut flour, eggs, cinnamon, vanilla and nativia into your blender and whizz on high for about 30 seconds until well combined and light and fluffy.');
m.add('Meanwhile place your frozen berries into a pan and let them heat through and soften.');
m.add('Heat a small nonstick crepe pan and add coconut oil.');
m.add('Pour in &frac13; of the batter into the pan and gently fry for a min until firm enough to flip, then cook other side for a few seconds until done, but don’t over cook them.');
m.add('Repeat until all three crepes are done.');
m.add('Stuff with your berries and top with a dollop of yoghurt and serve immediately.');
m.add('You can dust with Erythritol icing sugar if you like!');


