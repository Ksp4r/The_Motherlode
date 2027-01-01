const recipeData = {"title":"Baked Eggs with Spinach","version":"2.3.1","type":"Breakfast","meal":["Breakfast"],"style":[],"diet":["Vegetarian","Gluten Free","Nut Free"],"hero":["Egg","Spinach","Cheese"],"keyword":["Fast"]}

//Version 2.3.1






h = new header(`Baked Eggs with Spinach`,`Breakfast`);
	h.add('The secret to great baked eggs is to cover the eggs with a drizzle of cream...and cheese always helps!');

i = new info('Prep Time', '5 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 1, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient('');
	i.add(2, ' handfuls Spinach Leaves');
	i.add(2, ' eggs');
	i.add(3, ' tbsp grated melting cheese');
	i.add(2, ' tbsp cream');
	i.add('Salt and pepper');

m = new method('');
	m.add('Preheat oven to 180&deg;C');
	m.add('In a non-stick pan over high heat, quickly fry the spinach leaves until they are wilted. This should only take 30 seconds.');
	m.add('Place the spinach in a ramekin, sprinkle with 1 tbsp of cheese, salt and pepper.');
	m.add('Crack the eggs and make sure they cover all the spinach, so the cream will sit on the eggs and won’t leak into the spinach.');
	m.add('pour over the cream, season with salt and pepper and sprinkle with the remaining cheese.');
	m.add('Bake for 5-8 minutes, depending on your oven. You want the whites just set so the yolks are still runny.');

n = new notes();
	n.add('Remember, it will continue to cook after removing from the oven, so you really do want to take it out when the whites are just set. It will cook through slightly more when resting');


