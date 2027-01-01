const recipeData = {"title":"One Pan Honey Mustard Sausage Bake","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Gluten Free","Lactose Free","Nut Free"],"hero":["Chicken Sausage","Mixed Vegetables"],"keyword":["All in One","Simple"]}

//Version 2.3.1






h = new header(`One Pan Honey Mustard Sausage Bake`,`Main`);

i = new info('Prep Time', '10 min');

i = new info('Cook Time','40 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Stacey Claire');

i = new ingredient();
	i.add(2, ' carrots','cubed 1cm');
	i.add(1, ' zucchini','cubed 2cm');
	i.add(5, ' button mushrooms','halved');
	i.add(1, ' small sweet potato','cubed 1cm');
	i.add(3, ' potatoes','cubed 1cm');
	i.add(1, ' handful green beans','halved');
	i.add(500, 'g chicken sausage','chopped 3cm, note 2');
	i.add(3, ' handfuls baby spinach');

i = new ingredient('Sauce:');
	i.add(3, ' tbsp olive oil');
	i.add(2, ' cloves garlic','minced');
	i.add(2, ' tbsp apple cider vinegar');
	i.add(3, ' tbsp honey');
	i.add(3, ' tbsp mustard','any kind');
	i.add(1, ' tsp dried thyme');
	i.add(1, ' pinch salt and pepper');

m = new method();
	m.add('Preheat the oven to 190&deg;C. place vegetables and sausage in a 15 x 30cm baking dish.');
	m.add('Whisk together the sauce ingredients and pour over. Bake for 30 minutes, stirring halfway through.');
	m.add('Stir in the baby spinach and cook under the broiler for 5 - 10 minutes until crisp. Serve with a side salad or on its own.');

n = new notes();
	n.add('Vegetables can be substituted for any prefered, or on hand, for a total of 5 cups.');
	n.add('It can be ANY flavour sausage, or even chicken breast. This flavour works great with them all. Use what you have on hand, rather than buying new.');


