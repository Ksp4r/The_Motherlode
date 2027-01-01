const recipeData = {"title":"Greek Fishermanâ€™s Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Greek Fisherman’s Soup`,`Main`,`Kakavia, Greek Fisherman’s Soup, is a classic recipe. Use the freshest whole fish that you can find and follow my recipe to create a healthy and delicious meal.`);
  
i = new serving('Yield', 6, 'Serves');

 i = new info('Derivative', 'Dimitra’s Dishes');

i = new ingredient('');
i.add(1000, 'g whole white fish<note-ref>, red snapper / cod / mokfish ect., scaled and cleaned</note-ref> ');
i.add(0.25, ' cup olive oil');
i.add(1, ' small onion<note-ref>, finely chopped</note-ref>');
i.add(1, ' stalk celery<note-ref>, diced</note-ref>');
i.add(2, ' cloves garlic<note-ref>, grated</note-ref>');
i.add(3, ' potatoes<note-ref>, peeled, diced</note-ref>');
i.add(425, 'g canned tomato puree');
i.add('Salt and pepper <note-ref>, to taste</note-ref>');
i.add(2, ' tbsp fresh parsley<note-ref>, chopped</note-ref>');
i.add(8, ' cups water');
i.add('Lemon wedges and toasted bread<note-ref>, to serve</note-ref>');

m = new method('');
m.add('Place the water and fish into a pot and season lightly with salt. Bring to a boil then simmer for 20 minutes. Transfer the fish to a platter and strain the broth to catch any fish bones. Discard the bones.');
m.add('Wipe down the pot and add the onion, olive oil, and celery. Cook over medium heat until soft. Add the garlic and warm through. Add the potatoes and season with salt and pepper. Add the pureed tomato and cook over medium-low heat for 10 minutes.');
m.add('Add the stock and bring to a boil. Reduce the heat to medium-low and simmer until the potatoes are tender. ');
m.add('Carefully remove the bones and skin from the fish and discard them. Cut the fish into chunks and add them to the soup. Taste and adjust the seasoning if needed. Garnish with parsley and serve with lemon wedges and toasted bread. Enjoy!');



