const recipeData = {"title":"Hearty Bacon, Lentil & Vegetable Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Hearty Bacon, Lentil & Vegetable Soup`,`Main`,`A healthy meal has never been easier than with this effortless soup. Bacon adds a crisp, salty flavour while carrots, celery and lentils pack this meal with nutrition.`);
  
i = new info('Cook Time', '30 min');

 i = new serving('Yield', 4, 'Serves');

 i = new info('Derivative', 'Women’s Weekly Food')

i = new ingredient('');
i.add(1, ' tbsp olive oil');
i.add(150, 'g brown onion<note-ref>, finely chopped</note-ref>');
i.add(4, ' rashers bacon<note-ref>, finely chopped</note-ref>');
i.add(300, 'g celerey<note-ref>, trimmed, coarsely chopped</note-ref>');
i.add(240, 'g carrot<note-ref>, coarsely chopped</note-ref>');
i.add(2, ' cloves garlic<note-ref>, crushed</note-ref>');
i.add(200, 'g red lentils');
i.add(1000, 'ml salt-reduced chicken stock');
i.add(0.25, ' cup fresh chives<note-ref>, finely chopped</note-ref>');
i.add('Salt and pepper');

m = new method('');
m.add('Heat oil in large saucepan. Cook the onion, bacon, celery, carrots and garlic over high heat until softened.');
m.add('Add the lentils and stock and bring to the boil. Reduce heat, simmer, uncovered for about 15 minutes or until vegetables and lentil are tender. Stir in chives and season to taste with salt and freshly ground pepper.');



