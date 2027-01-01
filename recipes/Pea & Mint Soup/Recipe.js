const recipeData = {"title":"Pea & Mint Soup","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





new header(`Pea & Mint Soup`,`Main`,``);

i = new info('Prep Time', '15 min');

 i = new info('Cook Time', '10 min');

 i = new serving('Yield', 2, 'Serves?');
 
i = new info('Derivative', 'Alive and Cooking');

i = new ingredient('');
i.add(360, 'g frozen green peas');
i.add(2, ' large potatoes<note-ref>peeled, chopped');
i.add(1500, 'ml chicken stock');
i.add(125, 'ml pouring cream');
i.add(1, ' tbsp mint<note-ref>chopped');
i.add('sea salt & cracked black pepper');
i.add('Crusty bread<note-ref>to serve');

i = new ingredient('Pepper Sour Cream:');
i.add(120, 'g sour cream');
i.add(1, ' tsp black pepper<note-ref>coarsely cracked');

m = new method('');
m.add('Place the peas, potato and stock in a saucepan over a medium-high heat and bring to a boil. Cover and cook for 10 minutes or until potato is tender.');
m.add('Roughly blend the soup and return to the saucepan over a medium heat. Add the cream, mint, salt and pepper and heat until hot. Serve with pepper sour cream and crusty bread.');

m = new method('To make the pepper sour cream:');
m.add('Combine the sour cream and pepper.');


