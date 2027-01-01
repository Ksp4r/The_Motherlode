const recipeData = {"title":"Simple Seafood Marinade","version":"3.0.0","type":"Method","meal":["Method"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





new header(`Simple Seafood Marinade`,`Method`,`Great for fish or shrimp.`);

i = new info('Prep Time', '5 min');
  
i = new serving('Yield', 1500, 'g meat');

i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('');
	i.add(0.25, ' cup olive oil');
	i.add(1 ' lemon','zested');
	i.add(2, ' tbsp lemon juice');
	i.add(2, ' cloves garlic');
	i.add(0.25, ' tsp black pepper');
	i.add(2, ' tbsp parsley<note-ref>, chopped');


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

n = new notes();
n.add('Add salt just prior to cooking.');


