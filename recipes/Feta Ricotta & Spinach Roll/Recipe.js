const recipeData = {"title":"Feta Ricotta & Spinach Roll","version":"1.0.0","type":"Side","meal":["Side"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Feta Ricotta & Spinach Roll`,`Side`,`Feta Ricotta Spinach Rolls recipe. Easy to bake Feta Ricotta Spinach Rolls. Its a hearty vegetarian meal.`);

i = new info('Prep Time', '20 min');

 i = new info('Cook Time', '30 min');

 i = new serving('Yield', 10, 'Rolls');
i = new info('Derivative', 'Lisa Ho');

i = new ingredient('');
i.add(110, 'g Danish smooth feta');
i.add(90, 'g Australian Chunky feta');
i.add(300, 'g ricotta');
i.add(250, 'g frozen spinach<note-ref>120g dry weight');
i.add(3, ' sheets puff pastry');
i.add(1, ' tsp garlic salt<note-ref>, optional');
i.add('Salt and pepper');
i.add('Extra egg yolk<note-ref>, for egg wash');
i.add('Black pepper and nigella seeds<note-ref>, for sprinkle');

m = new method('');
m.add('Preheat oven to 180&deg;C. Place baking tray in the oven.');
m.add('Crumble Danish and Australian feta into a mixing bowl. Add ricotta, spinach, salt and pepper. Mix well. ');
m.add('Divide each sheet of puff pastry into 6. Place about 2-3 tbsp of spinach cheese mix onto the pastry. Brush the sides with egg wash and roll.');
m.add('Place spinach rolls onto the greaseproof paper. Brush the top with remaining egg wash. Sprinkle with freshly ground pepper and nigella seeds.');
m.add('Slide the baking paper onto the hot baking tray. Place the tray into the oven and bake for 30 minutes or until golden in colour. Serve immediately.');

n = new nutrition();
n.serve = '1 roll';
n.energy = '190cal';
n.protein.v = '8.5g';
n.fat.v = '11.3g';
n.sfat.v = '5.6g';
n.chol.v = '82g';
n.carbs.v = '12.9g';
n.sugar.v = '3.9g';
n.fibre.v = '1.3g';
n.Na.v = '494mg';
n.show();



