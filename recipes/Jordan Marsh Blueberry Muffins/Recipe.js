const recipeData = {"title":"Jordan Marsh Blueberry Muffins","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Jordan Marsh Blueberry Muffins`,`Dessert`,`The Best Blueberry Muffins are perfectly sweet, easy to make, and full of blueberry flavor. you’ll love this recipe from the world famous original Jordan Marsh department store muffins.`);

i = new info('Prep Time', '5 min');

 i = new info('Cook Time', '30 min');

 i = new serving('Yield', 12, 'Muffins');
 
i = new info('Derivative', 'Jordan Marsh');

i = new ingredient('');
i.add(115, 'g butter<note-ref>, softened');
i.add(200, 'g sugar');
i.add(2, ' large eggs');
i.add(2, ' tsp baking powder');
i.add(0.5, ' tsp salt');
i.add(250, 'g all-purpose flour');
i.add(0.5, ' cup milk');
i.add(370, 'g fresh blueberries');
i.add(50, 'g sugar<note-ref>, for topping');

m = new method('');
m.add('Preheat oven to 190&deg;C. Line a muffin tin with paper liners. Lightly grease paper liners with nonstick cooking spray.');
m.add('In a large mixing bowl, use a hand mixer to cream together butter and sugar, about two minutes.');
m.add('Beat in eggs until combined. Add in the baking powder, salt, and vanilla and mix briefly.');
m.add('Add in half of flour, mix with hand mixer until just combined, then add in half of the milk. Scrape the bottom and sides of the bowl and add in the remaining flour and milk, mixing in between additions.');
m.add('Add the blueberries to the batter and use a rubber spatula to gently fold them in.');
m.add('Divide the batter up amongst the 12 muffins. Sprinkle 1 teaspoon of sugar atop each muffin.');
m.add('Bake in the preheated oven for 30 minutes, until a toothpick inserted into the center comes out clean.');
m.add('Let muffins cool for 5 minutes in the pan before removing them and transferring to a wire rack to cool completely.');

n = new notes();
n.add('If using frozen blueberries, thaw by rinsing under water. Pat completely dry before using.');

n = new nutrition();
n.energy = '260kcal';
n.protein.v = '3g';
n.fat.v = '9g';
n.sfat.v = '5g';
n.chol.v = '48mg';
n.carbs.v = '42g';
n.sugar.v = '24g';
n.fibre.v = '1g';
n.Fe.v = '1.2mg';
n.Na.v = '180mg';
n.K.v = '136mg';
n.Ca.v = '52mg';
n.vitA.v = '310IU';
n.vitC.v = '3mg';
n.show();



