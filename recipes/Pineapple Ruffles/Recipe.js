const recipeData = {"title":"Pineapple Ruffles","version":"2.3.1","type":"Dessert","meal":["Dessert","Snack"],"style":[],"diet":["Vegetarian"],"hero":["Coconut","Pineapple"],"keyword":["Set & Forget","Simple","No Cooker"]}

//Version 2.3.1






h = new header(`Pineapple Ruffles`,`Dessert`);
	h.add('Little bites of heaven.');

i = new info('Prep Time', '15 min');

i = new info('Chill Time', '1 hr');

i = new serving('Yield', 8, 'Serves');;

i = new info('Derivative','Australia’s Best Recipes');

i = new ingredient();
	i.add(250, 'g biscuits','crushed');
	i.add(225, 'g canned pineapples','crushed, drained');
	i.add(395, 'g condensed milk');
	i.add(0.5, ' cup shredded coconut');
	i.add(1, ' cup coconut','go figure');

m = new method();
	m.add('Mix all the ingredients together and roll into bite-sized balls.');
	m.add('roll in coconut and refridgerate for 1 hour.');


