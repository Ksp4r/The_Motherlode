const recipeData = {"title":"Thai Marinade","version":"1.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





new header(`Thai Marinade`,`Method`,`Great for chicken, beef and seafood.`);

i = new info('Prep Time', '5 min');
 
i = new serving('Yield', 1500, 'g meat');

 i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
	i.add(1/3, ' cup cilantro<note-ref>, chopped');
	i.add(2, ' cloves garlic<note-ref>, minced');
	i.add(1, ' tbsp chilli paste');
	i.add(0.25, ' cup soy sauce');
	i.add(2, ' tbsp fish sauce');
	i.add(2, ' tbsp lime juice');
	i.add(0.25, ' cup canola / vegetable oil');
	i.add(3, ' tbsp brown sugar');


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


