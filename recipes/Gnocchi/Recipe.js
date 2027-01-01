const recipeData = {"title":"Gnocchi","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Gnocchi`,`Main`,``);

i = new info('Prep Time', '40 min');

i = new info('Cook Time', '5 min');

 i = new serving('Yield', 4, 'Serves');

 i = new info('Derivative', 'Woolworths Fresh Ideas');

i = new ingredient('');
i.add(400, 'g sweet potato<note-ref>~2cm cubes');
i.add(2, ' cups skim milk');
i.add(420, 'g unsalted chickpeas<note-ref>drained');
i.add(1, ' tsp cinnamon');
i.add(1, ' tbsp olive oil');
i.add(3, ' cloves garlic<note-ref>minced');
i.add(10, 'g fresh sage leaves');
i.add(3, ' cups spinach');
i.add(500, 'g gnocchi<note-ref>cooked');
i.add(200, 'g light ricotta');
i.add(40, 'g parmesan<note-ref>grated');

m = new method('');
m.add('Preheat oven to 180&deg;C. Line a baking tray with paper and spread on sweet potato. Bake for 20 minutes or until tender and golden.');
m.add('Place sweet potato, milk, chickpeas and cinnamon in a blender and blitz until combines. Set aside.');
m.add('Heat oil in a large frying pan over medium heat. Saute the garlic and sage for 2 minutes or until garlic is almost golden and sage crispy. Add spinach and stir for 1 minute or until wilted. Add sweet potato mixture and stir for 1 minute or until heated through.');
m.add('Add gnocchi to the pan and toss to coat. Fold through the ricotta and sprinkle with parmesan to serve.');



