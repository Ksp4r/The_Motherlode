const recipeData = {"title":"Purple Monster Smoothie","version":"1.0.0","type":"Drink","meal":["Drink"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0

new header(`Purple Monster Smoothie`,`Drink`,``);

i = new info('Prep Time', '5 min');

 i = new serving('Yield', 1, 'Smoothie');
i = new info('Derivative', 'fit brians blog(??)');

i = new ingredient('');
i.add(2, ' frozen bananas<note-ref>chopped');
i.add(0.5, ' cup frozen blueberries');
i.add(1, ' cup orange juice<note-ref>Note 1');
i.add(1, ' tbsp honey');
i.add(1, ' tsp vanilla');

m = new method('');
m.add('Place all ingredients in a blender and puree. that’s it...Enjoy!');

n = new notes();
n.add('Substitutions:');
	n.sub('Orange juice can be substituted for soy milk if desired for some reason.');


