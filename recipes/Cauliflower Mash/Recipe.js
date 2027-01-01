const recipeData = {"title":"Cauliflower Mash","version":"2.3.1","type":"Side","meal":["Side"],"style":[],"diet":["Vegetarian","Gluten Free"],"hero":["Cauliflower"],"keyword":["Fast","Simple"]}

//Version 2.3.1






new header(`Cauliflower Mash`,`Side`);

i = new ingredient('');
	i.add('Cauliflower','whole');
	i.add(1.5, ' tbsp Unsalted Butter');
	i.add(1.5, ' tbsp Sour Cream');
	i.add(3, ' cloves Garlic');
	i.add(0.25, ' cup Parmesan Cheese');
	i.add('Salt & Pepper','to taste');

m = new method('');
	m.add('Boil Cauliflower in salted water and let strain for 10-15 minutes. ');
	m.add('Heat butter in a pan and saute garlic until fragrant.');
	m.add('Blend garlic with cauliflower and mash.');
	m.add('Stir in cheese and sour cream, then serve.');


