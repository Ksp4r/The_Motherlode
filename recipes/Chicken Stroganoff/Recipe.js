const recipeData = {"title":"Chicken Stroganoff","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Chicken Stroganoff`,`Main`,`You love Beef Stroganoff...now try CHICKEN! Golden seared chicken with a creamy mushroom Stroganoff gravy, I like making this with whole chicken thighs so I can brown it nicely which leaves brown bits in the pan that makes an incredible flavour base for the sauce!`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '15 min');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('Chicken:');
i.add(600, 'g chicken thigh<note-ref>, boneless, skinless, Note 1</note-ref>');
i.add(1, ' tsp garlic powder');
i.add('Salt and pepper');
i.add(1, ' tbsp olive oil');
i.add(300, 'g pasta or egg noodles<note-ref>, to serve, Note 3</note-ref>');
i.add('Chopped parsley or chives<note-ref>, for garnish, optional</note-ref>');

i = new ingredient('Gravy:');
i.add(1, ' large onion<note-ref>, chopped</note-ref>');
i.add(300, 'g mushrooms<note-ref>, sliced not-too-thin</note-ref>');
i.add(40, 'g butter');
i.add(2, ' tbsp flour<note-ref>, Note 2</note-ref>');
i.add(500, 'ml beef broth/stock<note-ref>, salt reduced</note-ref>');
i.add(1, ' tbsp Dijon mustard');
i.add(150, 'g sour cream/yoghurt');

m = new method('');
m.add('Sprinkle chicken with garlic powder, salt and pepper on both sides.');
m.add('Heat oil in a large skillet over medium heat. Place chicken in skillet smooth side down.');
m.add('Press down lightly with with spatula. Cook for 4 minutes until golden.');
m.add('Turn and press lightly with spatula. Cook for 2 minutes. Remove chicken onto a plate.');
m.add('Turn heat down to medium high. Add butter, melt. Then add onions, cook for 1 minute, then add mushrooms.');
m.add('Cook mushrooms until golden. Scrape bottom of fry pan to get all the golden bits off (this is flavour!). ');
m.add('Add flour, cook, stirring, for 1 minute. Add half the broth while stirring. Once incorporated, add remaining broth.');
m.add('Stir, then add sour cream and mustard. Stir until incorporated (don’t worry if it looks split, sour cream will "melt" as it heats).');
m.add('Bring to simmer ,then reduce heat to medium low. Once it thickens to the consistency of pouring cream (3 minutes), adjust salt and pepper to taste.');
m.add('Add chicken back in (including plate juices). Simmer for 1 minute, then remove from stove.');
m.add('Serve over pasta or egg noodles, sprinkled with parsley or chives if desired.');

n = new notes();
n.add('If using breast, use 2 and either slice horizontally to form 4 "steaks" in total or chop into bite size pieces. If using tenderloin, use whole or chop. If cut into bite size pieces, still follow the recipe. ie brown then remove, then return into pan.');
n.add('Any wheat flour is fine here, I use plain white flour (all purpose). Or use 1 tbsp cornstarch / cornflour mixed with 1 tbsp water (makes it Gluten Free), mix those together then add that in with the beef broth.');
n.add('I like serving this with pasta. it’s also great with mashed potato, rice, polenta - anything that’s suitable to slop up all that gravy!');
n.add('To reduce fat, use low fat sour cream and reduce butter to 2 tbsp, and use a non stick pan. Mixture will seem drier once you add flour but don’t worry!');

n = new nutrition();
n.energy = '389cal';
n.protein.v = '23g';
n.fat.v = '29g';
n.sfat.v = '9g';
n.chol.v = '133mg';
n.carbs.v = '8g';
n.sugar.v = '3g';
n.fibre.v = '1g';
n.Fe.v = '1.5mg';
n.Na.v = '511mg';
n.K.v = '570mg';
n.Ca.v = '53mg';
n.vitA.v = '280IU';
n.vitC.v = '3.1mg';
n.show();



