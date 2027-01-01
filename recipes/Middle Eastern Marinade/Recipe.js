const recipeData = {"title":"Middle Eastern Marinade","version":"1.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





new header(`Middle Eastern Marinade`,`Method`,`Great for chicken, lamb or beef.`);

i = new info('Prep Time', '5 min');
  
i = new serving('Yield', 1000, 'g meat');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
i.add(1, ' tbsp cardamon');
i.add(1, ' tbsp cumin');
i.add(1.5, ' tbsp all spice');
i.add(3, ' cloves garlic<note-ref>, crushed');
i.add(1, ' tsp salt');
i.add(1/3, ' cup extra virgin olive oil');
i.add(0.5, ' lemon','juiced');

m = new method('Marinade Times:');
m = new method('Chicken:');
m.add('20 min - 12 hrs');
m.list.setAttribute('style', 'list-style-type:none;');

m = new method('Beef, Pork & Lamb:');
m.add('3 hrs - 24 hrs');
m.list.setAttribute('style', 'list-style-type:none;');

m = new method('Seafood:');
m.add('10 min - 20 min');
m.list.setAttribute('style', 'list-style-type:none;');



