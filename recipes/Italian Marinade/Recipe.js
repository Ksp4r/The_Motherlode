const recipeData = {"title":"Italian Marinade","version":"1.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






new header(`Italian Marinade`,`Method`,`Great for chicken, pork and seafood.`);

i = new info('Prep Time', '5 min');
  
i = new serving('Yield', 1000, 'g meat');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
i.add(2, ' tbsp mustard');
i.add(3, ' cloves garlic<note-ref>, minced');
i.add(1, ' tsp dried herbs<note-ref>, basil, oregano or mixed herbs');
i.add(1, ' tbsp sugar');
i.add(1/3, ' cup white wine vinegar');
i.add(1, ' cup canola / vegetable oil');
i.add('Salt and pepper');

m = new method('Marinade Times:');

m = new method('Chicken:');
m.add('20 min - 12 hrs');

m = new method('Beef, Pork & Lamb:');
m.add('3 hrs - 24 hrs');

m = new method('Seafood:');
m.add('10 min - 20 min');



