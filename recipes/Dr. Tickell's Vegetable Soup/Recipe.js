const recipeData = {"title":"Dr. Tickell's Vegetable Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Dr. Tickell's Vegetable Soup`,`Main`,``);

i = new info('Prep Time', '10 min');

 i = new info('Cook Time', '30 min');

i = new ingredient('');
i.add(1, ' large clove garlic<note-ref>crushed');
i.add(2, ' medium potatoes<note-ref>sliced');
i.add(2, ' large carrots<note-ref>sliced');
i.add(2, ' wedges pumpkin<note-ref>sliced');
i.add(2, ' zucchini<note-ref>sliced');
i.add(1, ' stick celery<note-ref>sliced');
i.add(1, ' parsnip<note-ref>sliced');
i.add(1, ' brown onion<note-ref>sliced');
i.add(1, ' large leek<note-ref>sliced');
i.add('Extra vegetables<note-ref>Any of your choice');
i.add(6, ' cups beef stock');
i.add(2, ' large tomatoes<note-ref>diced');
i.add(2, ' bay leaves');
i.add(1, ' tbsp canola spread');
i.add('black pepper');
i.add(1, ' can red kidney beans<note-ref>strained');
i.add(250, 'g frozen baby peas');

m = new method('');
m.add('Melt the canola in a large pot. When hot, addd the garlic and potatoes, carrots, pumpkin, zucchini, celery, parsnip, onion, leek and extra vegetables.');
m.add('Stir for 3 minutes. Add tomatoes, beef stock, bay leaves and pepper. ');
m.add('Bring to a boil and gently simmer until vegetables are just cooked. add kidney beans and peas. ');
m.add('Bring to a boil again and remove from heat. Discard the bay leaves and serve.');

n = new notes();
n.add('Optional - Sprinkle a small amount of grated cheese on each bowl of soup.');



