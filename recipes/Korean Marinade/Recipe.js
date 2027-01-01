const recipeData = {"title":"Korean Marinade","version":"1.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Korean Marinade`,`Method`,`Great for chicken, beef or seafood.`);

i = new info('Prep Time', '5 min');
  
i = new serving('Yield', 1000, 'g meat');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
i.add(1, ' apple<note-ref>, grated, or 1&frac12; cups apple juice');
i.add(8, ' cloves garlic<note-ref>, crushed');
i.add(1, ' tbsp sesame oil');
i.add(3, ' tbsp soy sauce');
i.add(2, ' tbsp brown sugar');
i.add(1, ' large brown onion<note-ref>, finely sliced');

m = new method('Marinade Times:');
m = new method('Chicken:');
m.add('20 min - 12 hrs');

m = new method('Beef, Pork & Lamb:');
m.add('3 hrs - 24 hrs');

m = new method('Seafood:');
m.add('10 min - 20 min');



