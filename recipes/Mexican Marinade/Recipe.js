const recipeData = {"title":"Mexican Marinade","version":"1.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





new header(`Mexican Marinade`,`Method`,`Great for chicken or beef.`);

i = new info('Prep Time', '5 min');
  
i = new serving('Yield', 1000, 'g meat');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
i.add(0.5, ' cup olive oil');
i.add(0.5, ' cup lime juice');
i.add(2, ' tsp sugar');
i.add(1.5, ' tsp salt');
i.add(1, ' tsp cumin');
i.add(4, ' cloves garlic<note-ref>, minced');
i.add(1/3, ' cup vinegar<note-ref>, not balsamic');
i.add(2, ' tsp oregano');
i.add(1, ' tsp black pepper');
i.add(1, ' tbsp paprika');
i.add(1, ' tbsp onion powder');
i.add('Chilli powder<note-ref>, to taste');

m = new method('Marinade Times:');
m = new method('Chicken:');
m.add('20 min - 12 hrs');
m.list.setAttribute('style','list-style-type:none;');

m = new method('Beef, Pork & Lamb:');
m.add('3 hrs - 24 hrs');
m.list.setAttribute('style','list-style-type:none;');

m = new method('Seafood:');
m.add('10 min - 20 min');
m.list.setAttribute('style','list-style-type:none;');



