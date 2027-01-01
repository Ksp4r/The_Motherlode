const recipeData = {"title":"Mexican Chicken Bake","version":"2.3.1","type":"Main","meal":["Main","Rice"],"style":[],"diet":["Gluten Free","Nut Free"],"hero":["Chicken Breast"],"keyword":["All in One"]}

//Version 2.3.1






h = new header(`Mexican Chicken Bake`,`Main`);
	h.add('If you love one-pan meals, you’ll love how easy this Mexican Chicken Bake is. You can sneak in a stack of veg, switch the chicken for beef, pork, tofu and best of all, save yourself a ton of time washing up.');
	h.add('I love how versatile this chicken bake is. It’s equally great with chicken chunks or chicken mince. Others have made it with chicken wings and even drumsticks too. It really is great!');
	
i = new info('Prep Time', '10 min');

i = new info('Cook Time','43 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Stacy Clare');

i = new ingredient();
	i.add(400, 'g chicken breast','diced');
	i.add(400, 'g black beans');
	i.add(400, 'g corn kernels');
	i.add(3, ' green shallots','finely chopped');
	i.add(3, ' roasted red capsicums','finely diced');
	i.add(2, ' carrots','finely diced');
	i.add(1, ' green capsicum','finely diced');
	i.add(2, ' limes','unwaxed, quartered');
	i.add(1, ' cup white rice');
	i.add(1, ' tsp paprika','heaped');
	i.add(1, ' tsp Mexican spice mix','heaped');
	i.add(500, 'g tomato passata');
	i.add(2, ' cups chicken broth');
	i.add(100, 'g tasty cheese','grated, to garnish');

i = new ingredient('To Serve:');
	i.add('Sour cream');
	i.add('Salad leaves');
	i.add('Guacamole');
	i.add('Olive oil');
	i.add('Salt and pepper');

m = new method();
	m.add('Preheat the oven to 180&deg;C. Lightly grease an oven dish with olive oil. <note-ref>Mine was 30 x 20cm.</note-ref>');
	m.add('Place all ingredients, except lime and cheese, in the dish. Mix well and place the lime quarters on top evenly. Cover with an oven tray, <note-ref>saves you using foil,</note-ref> and bake for 40 minutes.');
	m.add('Pull the dish out and stir well. <note-ref>The dish should be “nearly” done and not at all dry. If it is, ad some more broth or water.</note-ref> Flatten the top with the back of a spoon and sprinkle with cheese. Place under the grill for 3 minutes until the cheese is bubbling and crisp.');

n = new notes();
	n.add('If you want to turn this one into a vegetarian meal. Just add a tin of red kidney beans. And if you’re dairy-free, leave the cheese off or top with nutritional yeast. Eat it with coconut yogurt / cream instead.');

n = new nutrition();


